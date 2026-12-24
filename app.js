(function () {
  "use strict";

  const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MONTHS_FULL = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const VIEW_TITLES = {
    overview: "Overview",
    roster: "Monthly roster",
    teams: "Project teams",
    contacts: "Team contacts",
    escalation: "Escalation & key contacts",
    guide: "Shift guide"
  };

  const SHIFT_FILTER_LABELS = {
    ALL: "All Shifts",
    N: "Night (N)",
    GROUP_MORNING: "Morning (M/MS/MS1/MS2)",
    M: "Morning (M)",
    MS: "Morning (MS)",
    MS1: "Morning 1 (MS1)",
    MS2: "Morning 2 (MS2)",
    A: "Afternoon (A)",
    GS: "General (GS)",
    AD: "All Day (AD)",
    OC: "On-Call (OC)",
    GROUP_LEAVE: "Leave (L/UL)",
    GROUP_OFF: "Off/Holiday (WO/CO/PH)"
  };

  const THEME_STORAGE_KEY = "vocus_shifthub_theme";
  const SESSION_CONFIG_KEY = "vocus_shifthub_session_cfg_v1";

  const CSOC_TEXT_TO_CODE = {
    "06:00 am - 02:00 pm": "M",
    "06:00 am-2:00 pm": "M",
    "06:00 am - 03:00 pm": "M",
    "02:00 pm - 10:00 pm": "A",
    "2:00 pm-10:00 pm": "A",
    "02:00 pm - 11:00 pm": "A",
    "10:00 pm - 06:00 am": "N",
    "10:00 pm-6:00 am": "N",
    "10:00 pm - 07:00 am": "N",
    "night": "N",
    "all day": "AD",
    "week off": "WO",
    "weekoff": "WO",
    "compoff (co)": "CO",
    "compoff": "CO",
    "comp off": "CO",
    "leave": "L",
    "pl": "L",
    "ml": "L",
    "le": "L",
    "unplanned leave": "UL",
    "on call": "OC",
    "public holiday": "PH",
    "holiday": "PH",
    "hl": "PH"
  };

  const state = {
    theme: "light",
    unlocked: false,
    isEncryptedMode: false,
    eventsBound: false,
    authEventsBound: false,
    timersStarted: false,
    activeView: "overview",
    shifts: {},
    teamOverrides: {},
    teamShortCodes: {},
    teamGroupEmails: {},
    escalationMatrix: [],
    hierarchyContacts: [],
    portalAdmin: null,
    csocAliases: {},
    contacts: {},
    parsedMonths: {},
    availableMonths: [],
    selectedMonth: "",

    overviewTeam: "ALL",
    rosterTeam: "ALL",
    rosterDuty: "ALL",
    rosterShift: "ALL",
    rosterSearch: "",
    selectedDirectoryTeam: "",
    teamMemberSearch: "",
    contactSearch: "",
    contactTeam: "ALL",
    escalationSearch: ""
  };

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeCSVCell(val) {
    const s = String(val === null || val === undefined ? "" : val);
    if (s.includes(",") || s.includes('"') || s.includes("\n") || s.includes("\r")) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  }

  function base64ToUint8Array(b64) {
    const bin = window.atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) {
      bytes[i] = bin.charCodeAt(i);
    }
    return bytes;
  }

  async function gunzipUint8Array(uint8Arr) {
    if (typeof DecompressionStream === "undefined") {
      throw new Error("This browser does not support DecompressionStream. Please open ShiftHub in Microsoft Edge, Chrome, Firefox, or Safari.");
    }
    const ds = new DecompressionStream("gzip");
    const stream = new Blob([uint8Arr]).stream().pipeThrough(ds);
    const ab = await new Response(stream).arrayBuffer();
    return new Uint8Array(ab);
  }

  async function decryptRosterPayload(payload, passcode) {
    if (!window.crypto || !window.crypto.subtle) {
      throw new Error("Web Crypto API requires HTTPS or localhost/file access.");
    }
    const enc = new TextEncoder();
    const salt = base64ToUint8Array(payload.salt);
    const iv = base64ToUint8Array(payload.iv);
    const ciphertext = base64ToUint8Array(payload.ct);
    const iterations = Number(payload.iter) || 210000;

    const keyMaterial = await window.crypto.subtle.importKey(
      "raw",
      enc.encode(passcode),
      { name: "PBKDF2" },
      false,
      ["deriveKey"]
    );

    const aesKey = await window.crypto.subtle.deriveKey(
      {
        name: "PBKDF2",
        salt: salt,
        iterations: iterations,
        hash: "SHA-256"
      },
      keyMaterial,
      { name: "AES-GCM", length: 256 },
      false,
      ["decrypt"]
    );

    let plainBuffer;
    try {
      plainBuffer = await window.crypto.subtle.decrypt(
        { name: "AES-GCM", iv: iv },
        aesKey,
        ciphertext
      );
    } catch (e) {
      throw new Error("INVALID_PASSCODE");
    }

    let plainBytes = new Uint8Array(plainBuffer);
    if (payload.zip === "gzip") {
      plainBytes = await gunzipUint8Array(plainBytes);
    }

    const jsonStr = new TextDecoder().decode(plainBytes);
    return JSON.parse(jsonStr);
  }

  function getPayloadFingerprint(payload) {
    return `${payload.salt || ""}:${(payload.ct || "").slice(0, 24)}`;
  }

  function saveSessionConfig(payload, cfgObj) {
    try {
      const wrapper = {
        fp: getPayloadFingerprint(payload),
        cfg: cfgObj
      };
      window.sessionStorage.setItem(SESSION_CONFIG_KEY, JSON.stringify(wrapper));
    } catch (e) {}
  }

  function loadSessionConfig(payload) {
    try {
      const raw = window.sessionStorage.getItem(SESSION_CONFIG_KEY);
      if (!raw) return null;
      const wrapper = JSON.parse(raw);
      if (wrapper && wrapper.fp === getPayloadFingerprint(payload) && wrapper.cfg && wrapper.cfg.months) {
        return wrapper.cfg;
      }
    } catch (e) {}
    return null;
  }

  function clearSessionConfig() {
    try {
      window.sessionStorage.removeItem(SESSION_CONFIG_KEY);
    } catch (e) {}
  }

  function getInitials(name) {
    const parts = String(name || "").trim().split(/\s+/);
    if (parts.length === 0 || !parts[0]) return "EM";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getTeamBadgeCode(teamName) {
    if (state.teamShortCodes && state.teamShortCodes[teamName]) {
      return state.teamShortCodes[teamName];
    }
    return String(teamName || "TM").slice(0, 2).toUpperCase();
  }

  function empRowKey(emp) {
    return `${emp.id}|${emp.team}`;
  }

  function isDarkTheme() {
    return state.theme === "dark";
  }

  function readSavedTheme() {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      return saved === "dark" ? "dark" : "light";
    } catch (e) {
      return "light";
    }
  }

  function saveThemePreference(theme) {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (e) {}
  }

  function applyTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    saveThemePreference(state.theme);

    const iconEl = document.getElementById("themeToggleIcon");
    const labelEl = document.getElementById("themeToggleLabel");
    if (iconEl && labelEl) {
      if (state.theme === "dark") {
        iconEl.innerHTML = "&#9728;";
        labelEl.textContent = "Light mode";
      } else {
        iconEl.innerHTML = "&#9790;";
        labelEl.textContent = "Dark mode";
      }
    }
  }

  function getBadgeStyleCSS(shiftDef) {
    if (!shiftDef) {
      return isDarkTheme()
        ? "background:#16223b;color:#94a3b8;border-color:#243352;"
        : "background:#f8fafc;color:#94a3b8;border-color:#e2e8f0;";
    }
    if (!isDarkTheme()) {
      return `background:${shiftDef.bg};color:${shiftDef.text};border-color:${shiftDef.border};`;
    }
    if (shiftDef.code === "N") {
      return "background:#1e3a5f;color:#bfdbfe;border-color:#60a5fa;";
    }
    return `background:#18243d;color:${shiftDef.border || "#e2e8f0"};border-color:${shiftDef.text || "#475569"};`;
  }

  function formatMonthKey(dateObj) {
    return `${dateObj.getFullYear()}-${pad2(dateObj.getMonth() + 1)}`;
  }

  function getMonthLabel(monthKey) {
    const [y, m] = monthKey.split("-").map(Number);
    return `${MONTHS_FULL[(m || 1) - 1]} ${y}`;
  }

  function getDaysInMonth(monthKey) {
    const [y, m] = monthKey.split("-").map(Number);
    return new Date(y, m, 0).getDate();
  }

  function parseMinutes(hhmm) {
    if (!hhmm || !hhmm.includes(":")) return null;
    const [h, m] = hhmm.split(":").map(Number);
    return Number.isNaN(h) || Number.isNaN(m) ? null : h * 60 + m;
  }

  function getSydneyZoneAbbr() {
    try {
      const sydParts = new Intl.DateTimeFormat("en-AU", {
        timeZone: "Australia/Sydney",
        timeZoneName: "short"
      }).formatToParts(new Date());
      const tzPart = sydParts.find((p) => p.type === "timeZoneName");
      return tzPart ? tzPart.value : "AEDT";
    } catch (e) {
      return "AEDT";
    }
  }

  function convertISTTimeToSydney(hhmm) {
    const mins = parseMinutes(hhmm);
    if (mins === null) return "";
    const abbr = getSydneyZoneAbbr();
    const offsetMinutes = abbr === "AEDT" ? 330 : 270;
    const ausTotal = (mins + offsetMinutes) % (24 * 60);
    return `${pad2(Math.floor(ausTotal / 60))}:${pad2(ausTotal % 60)}`;
  }

  function getAusTimingText(shiftDef) {
    if (!shiftDef || !shiftDef.start || !shiftDef.end) return "";
    if (shiftDef.aus) return shiftDef.aus;
    const abbr = getSydneyZoneAbbr();
    return `${convertISTTimeToSydney(shiftDef.start)} – ${convertISTTimeToSydney(shiftDef.end)} ${abbr}`;
  }

  function getEffectiveShift(code, emp) {
    const base = state.shifts[code];
    if (!base) return null;
    if (!emp) return base;

    const isOnshoreAU = /onshore/i.test(emp.role || "");
    const isAwsTeam = emp.team === "Automic, SNSG, Kafka & MFT" || emp.team === "AWS";
    if (
      isAwsTeam &&
      isOnshoreAU &&
      state.teamOverrides.AWS_ONSHORE &&
      state.teamOverrides.AWS_ONSHORE[code]
    ) {
      return Object.assign({}, base, state.teamOverrides.AWS_ONSHORE[code]);
    }

    const teamMap = state.teamOverrides[emp.team];
    if (teamMap && teamMap[code]) {
      return Object.assign({}, base, teamMap[code]);
    }
    return base;
  }

  function isOvernight(shiftDef) {
    if (!shiftDef || !shiftDef.isWorking || !shiftDef.start || !shiftDef.end) return false;
    const s = parseMinutes(shiftDef.start);
    const e = parseMinutes(shiftDef.end);
    return s !== null && e !== null && e <= s;
  }

  function isShiftActiveAt(shiftDef, assignedDate, now) {
    if (!shiftDef || !shiftDef.isWorking || !shiftDef.start || !shiftDef.end) return false;
    const sMin = parseMinutes(shiftDef.start);
    const eMin = parseMinutes(shiftDef.end);
    if (sMin === null || eMin === null) return false;

    const startDT = new Date(
      assignedDate.getFullYear(),
      assignedDate.getMonth(),
      assignedDate.getDate(),
      Math.floor(sMin / 60),
      sMin % 60,
      0
    );

    let duration = eMin - sMin;
    if (duration <= 0) duration += 24 * 60;
    const endDT = new Date(startDT.getTime() + duration * 60000);
    return now >= startDT && now < endDT;
  }

  function doesCodeMatchShiftFilter(code, shiftFilter) {
    const c = String(code || "").toUpperCase();
    if (!shiftFilter || shiftFilter === "ALL") return true;
    if (shiftFilter === "GROUP_MORNING") return c === "M" || c === "MS" || c === "MS1" || c === "MS2";
    if (shiftFilter === "GROUP_LEAVE") return c === "L" || c === "UL";
    if (shiftFilter === "GROUP_OFF") return c === "WO" || c === "CO" || c === "PH";
    return c === shiftFilter;
  }

  function getEmployeeMatchedDaysInMonth(emp, daysCount, shiftFilter) {
    const matchedDays = [];
    for (let d = 1; d <= daysCount; d++) {
      const code = emp.days[d] || "-";
      if (code !== "-" && doesCodeMatchShiftFilter(code, shiftFilter)) {
        matchedDays.push(d);
      }
    }
    return matchedDays;
  }

  function getFilteredRosterEmployees(monthKey, snapshot) {
    const daysCount = getDaysInMonth(monthKey);
    const monthEmps = state.parsedMonths[monthKey] || [];
    const q = state.rosterSearch.trim().toLowerCase();

    return monthEmps.filter((emp) => {
      const rKey = empRowKey(emp);
      if (state.rosterTeam !== "ALL" && emp.team !== state.rosterTeam) return false;
      if (q && !`${emp.id} ${emp.name} ${emp.role} ${emp.team}`.toLowerCase().includes(q)) return false;

      if (state.rosterDuty === "ACTIVE_NOW") {
        const activeInfo = snapshot.activeRowMap[rKey];
        if (!activeInfo) return false;
        if (state.rosterShift !== "ALL" && !doesCodeMatchShiftFilter(activeInfo.shift.code, state.rosterShift)) {
          return false;
        }
        return true;
      }

      if (state.rosterDuty === "WORKING_TODAY") {
        const todayRow = snapshot.todayRows.find((r) => empRowKey(r.emp) === rKey);
        const activeInfo = snapshot.activeRowMap[rKey];
        const isWorkingToday = todayRow && todayRow.shift && (todayRow.shift.isWorking || todayRow.shift.isOnCall);
        if (!activeInfo && !isWorkingToday) return false;

        if (state.rosterShift !== "ALL") {
          const todayCodeMatch = todayRow && doesCodeMatchShiftFilter(todayRow.code, state.rosterShift);
          const activeCodeMatch = activeInfo && doesCodeMatchShiftFilter(activeInfo.shift.code, state.rosterShift);
          if (!todayCodeMatch && !activeCodeMatch) return false;
        }
        return true;
      }

      if (state.rosterShift !== "ALL") {
        const matchedDays = getEmployeeMatchedDaysInMonth(emp, daysCount, state.rosterShift);
        if (matchedDays.length === 0) return false;
      }

      return true;
    });
  }

  function exportFilteredRosterCSV() {
    const snapshot = computeLiveSnapshot();
    const monthKey = state.selectedMonth;
    const daysCount = getDaysInMonth(monthKey);
    const [yearNum, monthNum] = monthKey.split("-").map(Number);
    const monthShort = MONTHS_FULL[(monthNum || 1) - 1].slice(0, 3);
    const filtered = getFilteredRosterEmployees(monthKey, snapshot);
    if (filtered.length === 0) return;

    const csvRows = [];

    if (state.rosterDuty === "ACTIVE_NOW" || state.rosterDuty === "WORKING_TODAY") {
      const todayFormatted = snapshot.todayDate.toLocaleDateString("en-GB", {
        day: "2-digit", month: "short", year: "numeric"
      });
      csvRows.push([
        "Emp ID", "Employee Name", "Role", "Team", "Date",
        "Shift Code", "Shift Label", "IST Timings", "Australia Timings", "Current Status"
      ].map(escapeCSVCell).join(","));

      filtered.forEach((emp) => {
        const rKey = empRowKey(emp);
        const todayRow = snapshot.todayRows.find((r) => empRowKey(r.emp) === rKey);
        const activeInfo = snapshot.activeRowMap[rKey];
        const effShift = activeInfo
          ? activeInfo.shift
          : (todayRow ? todayRow.shift : null);
        const code = effShift ? effShift.code : (todayRow ? todayRow.code : "-");
        const label = effShift ? effShift.label : "Unassigned";
        const istStr = effShift && effShift.start && effShift.end ? `${effShift.start} - ${effShift.end} IST` : "Non-timed";
        const ausStr = effShift && effShift.start && effShift.end ? getAusTimingText(effShift) : "Non-timed";
        const statusStr = todayRow ? todayRow.statusLabel : (activeInfo ? `On ${activeInfo.shift.label}` : "Scheduled");

        csvRows.push([
          emp.id, emp.name, emp.role, emp.team, todayFormatted,
          code, label, istStr, ausStr, statusStr
        ].map(escapeCSVCell).join(","));
      });
    } else if (state.rosterShift !== "ALL") {
      const activeDayCols = [];
      for (let d = 1; d <= daysCount; d++) {
        const hasMatchOnDay = filtered.some((emp) => {
          const c = emp.days[d] || "-";
          return c !== "-" && doesCodeMatchShiftFilter(c, state.rosterShift);
        });
        if (hasMatchOnDay) activeDayCols.push(d);
      }

      const dayHeaders = activeDayCols.map((d) => {
        const dt = new Date(yearNum, monthNum - 1, d);
        return `${pad2(d)} ${monthShort} (${WEEKDAYS_SHORT[dt.getDay()]})`;
      });

      csvRows.push([
        "Emp ID", "Employee Name", "Role", "Team",
        `Total ${SHIFT_FILTER_LABELS[state.rosterShift] || state.rosterShift} Days`,
        "Scheduled Dates",
        ...dayHeaders
      ].map(escapeCSVCell).join(","));

      filtered.forEach((emp) => {
        const matchedDays = getEmployeeMatchedDaysInMonth(emp, daysCount, state.rosterShift);
        const dateListStr = matchedDays.map((d) => `${pad2(d)} ${monthShort}`).join("; ");
        const dayCells = activeDayCols.map((d) => {
          const c = emp.days[d] || "-";
          return (c !== "-" && doesCodeMatchShiftFilter(c, state.rosterShift)) ? c : "";
        });

        csvRows.push([
          emp.id, emp.name, emp.role, emp.team,
          matchedDays.length,
          dateListStr,
          ...dayCells
        ].map(escapeCSVCell).join(","));
      });
    } else {
      const allDayHeaders = [];
      for (let d = 1; d <= daysCount; d++) {
        const dt = new Date(yearNum, monthNum - 1, d);
        allDayHeaders.push(`${pad2(d)} ${monthShort} (${WEEKDAYS_SHORT[dt.getDay()]})`);
      }

      csvRows.push([
        "Emp ID", "Employee Name", "Role", "Team", ...allDayHeaders
      ].map(escapeCSVCell).join(","));

      filtered.forEach((emp) => {
        const dayCells = [];
        for (let d = 1; d <= daysCount; d++) {
          dayCells.push(emp.days[d] || "-");
        }
        csvRows.push([
          emp.id, emp.name, emp.role, emp.team, ...dayCells
        ].map(escapeCSVCell).join(","));
      });
    }

    const csvContent = "\uFEFF" + csvRows.join("\r\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const teamSlug = state.rosterTeam === "ALL"
      ? "AllTeams"
      : state.rosterTeam.replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "");
    const dutySlug = state.rosterDuty === "ALL" ? "" : `_${state.rosterDuty}`;
    const shiftSlug = state.rosterShift === "ALL" ? "" : `_Shift-${state.rosterShift}`;
    const searchSlug = state.rosterSearch.trim()
      ? `_Search-${state.rosterSearch.trim().replace(/[^a-zA-Z0-9]+/g, "-")}`
      : "";
    const fileName = `ShiftHub_${monthKey}_${teamSlug}${dutySlug}${shiftSlug}${searchSlug}.csv`;

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1500);
  }

  function splitRowSmart(line) {
    let delim = ",";
    if (line.includes("\t")) delim = "\t";
    else if (line.includes("|")) delim = "|";
    return line.split(delim).map((c) => c.trim());
  }

  function normalizeShiftToken(rawToken) {
    if (!rawToken) return "-";
    const clean = rawToken.trim();
    const lower = clean.toLowerCase();
    if (CSOC_TEXT_TO_CODE[lower]) return CSOC_TEXT_TO_CODE[lower];
    return clean.toUpperCase();
  }

  function parseMonthBlock(monthKey, rawText) {
    const daysCount = getDaysInMonth(monthKey);
    const employees = [];
    if (!rawText || typeof rawText !== "string") return employees;

    const rawLines = rawText.split(/\r?\n/);
    let locationTag = "Offshore";
    let i = 0;

    while (i < rawLines.length) {
      const line = rawLines[i].trim();
      if (!line || line.startsWith("#") || line.startsWith("//")) {
        i++;
        continue;
      }

      const cols = splitRowSmart(line);
      const c0Lower = (cols[0] || "").toLowerCase();
      const c1Lower = (cols[1] || "").toLowerCase();

      if (c0Lower === "onshore") { locationTag = "Onshore"; i++; continue; }
      if (c0Lower === "offshore") { locationTag = "Offshore"; i++; continue; }

      if (c0Lower === "date" && c1Lower === "day" && cols.length >= 3) {
        const empHeaders = cols.slice(2).filter((h) => h && !/^unnamed/i.test(h));
        const csocTemp = empHeaders.map((h) => {
          const alias = state.csocAliases[h.toLowerCase()];
          return {
            id: alias ? alias.id : `CSOC-${h.toUpperCase()}`,
            name: alias ? alias.name : h,
            role: alias ? alias.role : "SOC Analyst (Offshore)",
            team: "PIPE & Vocus IT CSOC Ops",
            days: {}
          };
        });
        for (let d = 1; d <= daysCount; d++) {
          csocTemp.forEach((emp) => { emp.days[d] = "-"; });
        }

        i++;
        while (i < rawLines.length) {
          const dLine = rawLines[i].trim();
          if (!dLine) { i++; continue; }
          const dCols = splitRowSmart(dLine);
          const parsedDate = new Date(dCols[0]);
          if (Number.isNaN(parsedDate.getTime())) break;
          const dayNum = parsedDate.getDate();
          if (dayNum >= 1 && dayNum <= daysCount) {
            csocTemp.forEach((emp, idx) => {
              emp.days[dayNum] = normalizeShiftToken(dCols[idx + 2] || "-");
            });
          }
          i++;
        }
        employees.push(...csocTemp);
        continue;
      }

      if (
        c0Lower === "domain" ||
        c0Lower === "empid" ||
        c0Lower === "shift" ||
        c0Lower.startsWith("morning shift") ||
        c0Lower.startsWith("general shift") ||
        c0Lower.startsWith("note:") ||
        (!cols[0] && !cols[1])
      ) {
        i++;
        continue;
      }

      if (cols.length < 5) { i++; continue; }

      const looksLikePhone = /^[+(0-9\s-]{7,}$/.test(cols[2] || "");
      if (looksLikePhone) {
        const team = cols[0];
        const name = cols[1];
        const phone = cols[2];
        const rawId = cols[3] || name;
        const id = rawId.includes("@") ? `${team.replace(/\s+/g, "")}-${employees.length + 1}` : rawId;
        const role = `${team} Associate (${locationTag})`;
        const days = {};
        for (let d = 1; d <= daysCount; d++) {
          days[d] = normalizeShiftToken(cols[3 + d] || "-");
        }
        if (!state.contacts[id]) {
          state.contacts[id] = { name, team, role, email: rawId.includes("@") ? rawId : "", phone };
        }
        employees.push({ id, name, role, team, days });
        i++;
        continue;
      }

      const [id, name, role, team, ...tokens] = cols;
      const days = {};
      for (let d = 1; d <= daysCount; d++) {
        days[d] = normalizeShiftToken(tokens[d - 1] || "-");
      }
      employees.push({ id, name, role, team, days });
      i++;
    }

    return employees;
  }

  function getNowInIST() {
    const now = new Date();
    try {
      const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Kolkata",
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).formatToParts(now);
      const map = {};
      parts.forEach((p) => { map[p.type] = p.value; });
      return new Date(
        Number(map.year),
        Number(map.month) - 1,
        Number(map.day),
        Number(map.hour) % 24,
        Number(map.minute),
        Number(map.second)
      );
    } catch (e) {
      return now;
    }
  }

  function computeLiveSnapshot() {
    const nowIST = getNowInIST();
    const todayDate = new Date(nowIST.getFullYear(), nowIST.getMonth(), nowIST.getDate());
    const yesterdayDate = new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate() - 1);
    const tomorrowDate = new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate() + 1);

    const todayKey = formatMonthKey(todayDate);
    const yesterdayKey = formatMonthKey(yesterdayDate);
    const tomorrowKey = formatMonthKey(tomorrowDate);

    const todayDay = todayDate.getDate();
    const yesterdayDay = yesterdayDate.getDate();
    const tomorrowDay = tomorrowDate.getDate();

    const todayRoster = state.parsedMonths[todayKey] || [];
    const yesterdayRoster = state.parsedMonths[yesterdayKey] || [];
    const tomorrowRoster = state.parsedMonths[tomorrowKey] || [];

    const activeNow = [];
    const activeCellKeys = new Set();
    const activeRowMap = {};
    const activeIdSet = new Set();

    yesterdayRoster.forEach((emp) => {
      const rKey = empRowKey(emp);
      const code = emp.days[yesterdayDay];
      const sDef = getEffectiveShift(code, emp);
      if (sDef && isOvernight(sDef) && isShiftActiveAt(sDef, yesterdayDate, nowIST)) {
        activeNow.push({ emp, shift: sDef, fromYesterday: true });
        activeRowMap[rKey] = { shift: sDef, fromYesterday: true };
        activeIdSet.add(emp.id);
        activeCellKeys.add(`${yesterdayKey}|${rKey}|${yesterdayDay}`);
      }
    });

    const nowMin = nowIST.getHours() * 60 + nowIST.getMinutes();
    const upcomingCandidates = [];
    const todayRows = [];

    todayRoster.forEach((emp) => {
      const rKey = empRowKey(emp);
      const code = emp.days[todayDay];
      const sDef = getEffectiveShift(code, emp);
      let statusType = "OFF";
      let statusLabel = sDef ? sDef.label : "Unassigned";

      if (sDef && sDef.isOnCall) {
        statusType = "ONCALL";
        statusLabel = "On-call standby";
      }

      if (activeRowMap[rKey]) {
        statusType = "ON_SHIFT";
        statusLabel = `On ${activeRowMap[rKey].shift.label.toLowerCase()}`;
      }

      if (sDef && sDef.isWorking) {
        const sMin = parseMinutes(sDef.start);
        const eMin = parseMinutes(sDef.end);

        if (isShiftActiveAt(sDef, todayDate, nowIST)) {
          if (!activeRowMap[rKey]) {
            activeNow.push({ emp, shift: sDef, fromYesterday: false });
            activeRowMap[rKey] = { shift: sDef, fromYesterday: false };
          }
          activeIdSet.add(emp.id);
          activeCellKeys.add(`${todayKey}|${rKey}|${todayDay}`);
          statusType = "ON_SHIFT";
          statusLabel = `On ${sDef.label.toLowerCase()}`;
        } else if (sMin !== null && sMin > nowMin) {
          const startDT = new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate(), Math.floor(sMin / 60), sMin % 60, 0);
          upcomingCandidates.push({ emp, shift: sDef, startDT, dayLabel: "Today" });
          if (statusType !== "ON_SHIFT") {
            const ausStart = convertISTTimeToSydney(sDef.start);
            statusType = "UPCOMING";
            statusLabel = `Upcoming (${sDef.start} IST / ${ausStart} ${getSydneyZoneAbbr()})`;
          }
        } else if (eMin !== null && !isOvernight(sDef) && nowMin >= eMin) {
          if (statusType !== "ON_SHIFT") {
            statusType = "ENDED";
            statusLabel = "Shift ended";
          }
        }
      }

      todayRows.push({ emp, code, shift: sDef, statusType, statusLabel });
    });

    tomorrowRoster.forEach((emp) => {
      const code = emp.days[tomorrowDay];
      const sDef = getEffectiveShift(code, emp);
      if (sDef && sDef.isWorking) {
        const sMin = parseMinutes(sDef.start);
        if (sMin !== null) {
          const startDT = new Date(tomorrowDate.getFullYear(), tomorrowDate.getMonth(), tomorrowDate.getDate(), Math.floor(sMin / 60), sMin % 60, 0);
          if (startDT.getTime() - nowIST.getTime() <= 24 * 3600 * 1000) {
            upcomingCandidates.push({ emp, shift: sDef, startDT, dayLabel: "Tomorrow" });
          }
        }
      }
    });

    upcomingCandidates.sort((a, b) => a.startDT - b.startDT);

    let nextHandover = null;
    if (upcomingCandidates.length > 0) {
      const earliestTime = upcomingCandidates[0].startDT.getTime();
      const batch = upcomingCandidates.filter((c) => c.startDT.getTime() === earliestTime);
      const istStart = batch[0].shift.start;
      nextHandover = {
        timeStr: istStart,
        ausTimeStr: `${convertISTTimeToSydney(istStart)} ${getSydneyZoneAbbr()}`,
        dayLabel: batch[0].dayLabel,
        shiftLabel: batch[0].shift.label,
        members: batch
      };
    }

    return {
      todayDate,
      todayKey,
      todayDay,
      todayRoster,
      todayRows,
      activeNow,
      activeIdSet,
      activeRowMap,
      activeCellKeys,
      nextHandover
    };
  }

  function updateClocks() {
    if (!state.unlocked) return;
    const now = new Date();
    try {
      const istTime = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(now);

      const clockISTEl = document.getElementById("clockIST");
      if (clockISTEl) clockISTEl.textContent = istTime;

      const sydTime = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Australia/Sydney",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      }).format(now);

      const sydAbbr = getSydneyZoneAbbr();
      const clockSydEl = document.getElementById("clockSydney");
      const sydZoneEl = document.getElementById("sydneyZoneLabel");
      if (clockSydEl) clockSydEl.textContent = sydTime;
      if (sydZoneEl) sydZoneEl.textContent = `Sydney · ${sydAbbr}`;
    } catch (e) {
      const fb = `${pad2(now.getHours())}:${pad2(now.getMinutes())}:${pad2(now.getSeconds())}`;
      const clockISTEl = document.getElementById("clockIST");
      const clockSydEl = document.getElementById("clockSydney");
      if (clockISTEl) clockISTEl.textContent = fb;
      if (clockSydEl) clockSydEl.textContent = fb;
    }
  }

  function getReferenceEmployees(snapshot) {
    return state.parsedMonths[state.selectedMonth] || snapshot.todayRoster || [];
  }

  function getUniqueTeams(employees) {
    return Array.from(new Set(employees.map((e) => e.team))).sort();
  }

  function getDirectoryExtrasForTeam(teamName, rosterList) {
    const rosterIds = new Set(rosterList.filter((e) => e.team === teamName).map((e) => e.id));
    const extras = [];
    Object.keys(state.contacts).forEach((id) => {
      const c = state.contacts[id];
      if (!c || !c.name) return;
      const belongs = c.team === teamName || (Array.isArray(c.teams) && c.teams.includes(teamName));
      if (belongs && !rosterIds.has(id)) {
        extras.push({
          id,
          name: c.name,
          team: teamName,
          role: c.role || "Associate",
          badgeLabel: c.badgeLabel || "Directory",
          isDirectoryExtra: true
        });
      }
    });
    return extras;
  }

  function renderPortalAdminFooter() {
    if (!state.portalAdmin || !state.portalAdmin.name) return;
    const mainEl = document.querySelector(".workspace-main");
    if (!mainEl) return;

    let footerEl = document.getElementById("portalAdminFooter");
    if (!footerEl) {
      footerEl = document.createElement("footer");
      footerEl.id = "portalAdminFooter";
      mainEl.appendChild(footerEl);
    }

    const adm = state.portalAdmin;
    const linkColor = isDarkTheme() ? "#bfdbfe" : "var(--vocus-royal)";
    const emailPart = adm.email
      ? ` (<a href="mailto:${escapeHTML(adm.email)}" style="color:${linkColor};text-decoration:none;font-weight:600;">${escapeHTML(adm.email)}</a>)`
      : "";

    footerEl.style.cssText =
      "margin-top:24px;padding:12px 16px;border-radius:10px;border:1px solid var(--border-light);background:var(--bg-white);display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:12.5px;color:var(--text-muted);";

    footerEl.innerHTML = `
      <div>
        <strong style="color:var(--text-primary);">Roster &amp; Directory Updates:</strong>
        ${escapeHTML(adm.note || "For shift updates or contact detail corrections, please contact")}
        <strong style="color:var(--text-primary);">${escapeHTML(adm.name)}</strong>${emailPart}.
      </div>
      <span style="font-size:11.5px;">${escapeHTML(adm.role || "Portal Admin")}</span>
    `;
  }

  function renderSidebarTeams(snapshot) {
    const baseEmps = snapshot.todayRoster.length > 0 ? snapshot.todayRoster : getReferenceEmployees(snapshot);
    const teams = getUniqueTeams(baseEmps);

    const container = document.getElementById("sidebarTeamsList");
    container.innerHTML = teams.map((teamName) => {
      const scheduledCount = baseEmps.filter((e) => e.team === teamName).length;
      const extraCount = getDirectoryExtrasForTeam(teamName, baseEmps).length;
      const totalCount = scheduledCount + extraCount;
      const initial = getTeamBadgeCode(teamName);
      return `
        <button type="button" class="sidebar-team-btn" data-team="${escapeHTML(teamName)}">
          <div class="sidebar-team-left">
            <span class="team-initial-box">${escapeHTML(initial)}</span>
            <div>
              <span class="sidebar-team-name">${escapeHTML(teamName)}</span>
              <span class="sidebar-team-count">${totalCount} team members</span>
            </div>
          </div>
          <span class="sidebar-arrow">&rsaquo;</span>
        </button>
      `;
    }).join("");

    container.querySelectorAll(".sidebar-team-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedDirectoryTeam = btn.getAttribute("data-team");
        switchView("teams");
      });
    });
  }

  function renderOverview(snapshot) {
    const dt = snapshot.todayDate;
    document.getElementById("overviewTodayDate").textContent = dt.toLocaleDateString("en-GB", {
      weekday: "short", day: "numeric", month: "long", year: "numeric"
    });
    document.getElementById("todayRosterDateSub").textContent = dt.toLocaleDateString("en-GB", {
      weekday: "long", day: "numeric", month: "long", year: "numeric"
    });

    const baseRoster = snapshot.todayRoster.length > 0 ? snapshot.todayRoster : getReferenceEmployees(snapshot);
    const teams = getUniqueTeams(baseRoster);
    const uniqueRosterStaffCount = new Set(baseRoster.map((e) => e.id)).size;

    const ovSelect = document.getElementById("overviewTeamSelect");
    ovSelect.innerHTML = `<option value="ALL">All teams (${teams.length})</option>` +
      teams.map((t) => `<option value="${escapeHTML(t)}">${escapeHTML(t)}</option>`).join("");
    if (teams.includes(state.overviewTeam)) ovSelect.value = state.overviewTeam;
    else state.overviewTeam = "ALL";

    document.getElementById("kpiTeams").textContent = String(teams.length);
    document.getElementById("kpiMembers").textContent = String(uniqueRosterStaffCount);
    document.getElementById("kpiOnShiftNow").textContent = String(snapshot.activeIdSet.size);

    if (snapshot.nextHandover) {
      const uniqueNextCount = new Set(snapshot.nextHandover.members.map((m) => m.emp.id)).size;
      document.getElementById("kpiNextShiftCount").textContent = String(uniqueNextCount);
      document.getElementById("kpiNextShiftFoot").textContent =
        `${snapshot.nextHandover.timeStr} IST · ${snapshot.nextHandover.ausTimeStr}`;
    } else {
      document.getElementById("kpiNextShiftCount").textContent = "0";
      document.getElementById("kpiNextShiftFoot").textContent = "No upcoming shift in 24h";
    }

    const displayTeams = state.overviewTeam === "ALL" ? teams : teams.filter((t) => t === state.overviewTeam);
    const covContainer = document.getElementById("teamCoverageList");
    covContainer.innerHTML = displayTeams.map((teamName) => {
      const total = baseRoster.filter((e) => e.team === teamName).length;
      const activeList = snapshot.activeNow.filter((a) => a.emp.team === teamName);
      const pct = total > 0 ? Math.round((activeList.length / total) * 100) : 0;

      const chipsHTML = activeList.length > 0
        ? `<div class="active-staff-chips">` +
            activeList.map((a) => `<span class="active-chip">${escapeHTML(a.emp.name)} &middot; ${escapeHTML(a.shift.code)} (${escapeHTML(a.shift.start)}–${escapeHTML(a.shift.end)} IST | ${escapeHTML(getAusTimingText(a.shift))})</span>`).join("") +
          `</div>`
        : "";

      return `
        <div class="coverage-item">
          <div class="coverage-item-top">
            <span class="coverage-team-name">${escapeHTML(teamName)}</span>
            <span class="coverage-ratio">${activeList.length} of ${total} on shift</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width:${pct}%;"></div>
          </div>
          ${chipsHTML}
        </div>
      `;
    }).join("");

    const hoContainer = document.getElementById("handoverContainer");
    if (!snapshot.nextHandover) {
      hoContainer.innerHTML = `<p class="muted-text">No scheduled shift handovers within 24 hours.</p>`;
    } else {
      const ho = snapshot.nextHandover;
      const members = state.overviewTeam === "ALL"
        ? ho.members
        : ho.members.filter((m) => m.emp.team === state.overviewTeam);

      hoContainer.innerHTML = `
        <div class="handover-time-row">
          <div>
            <span class="handover-time-big">${escapeHTML(ho.timeStr)}</span>
            <span class="handover-tz">IST</span>
          </div>
          <span class="muted-text" style="font-size:16px;">/</span>
          <div>
            <span class="handover-time-big">${escapeHTML(ho.ausTimeStr.split(" ")[0])}</span>
            <span class="handover-tz">${escapeHTML(ho.ausTimeStr.split(" ")[1] || "AEDT")}</span>
          </div>
        </div>
        <div class="handover-meta">
          ${escapeHTML(ho.dayLabel)} &middot; ${escapeHTML(ho.shiftLabel)} &middot; ${members.length} assignment${members.length === 1 ? "" : "s"}
        </div>
        <div class="handover-chips">
          ${members.map((m) => `<span class="handover-chip">${escapeHTML(m.emp.name)} (${escapeHTML(m.emp.team)})</span>`).join("")}
        </div>
      `;
    }

    const tbody = document.getElementById("todayRosterTbody");
    const rows = state.overviewTeam === "ALL"
      ? snapshot.todayRows
      : snapshot.todayRows.filter((r) => r.emp.team === state.overviewTeam);

    if (rows.length === 0) {
      tbody.innerHTML = `<tr><td colspan="4" class="muted-text" style="padding:20px;text-align:center;">No roster entries scheduled for today.</td></tr>`;
    } else {
      tbody.innerHTML = rows.map((row) => {
        const s = row.shift;
        const istTiming = s && s.start && s.end ? `${s.start} – ${s.end} IST` : "";
        const ausTiming = s && s.start && s.end ? getAusTimingText(s) : "";
        const combinedTiming = istTiming
          ? `${istTiming}  |  ${ausTiming}`
          : (s && s.isOnCall ? "Standby escalation" : "Non-working");

        const badgeStyle = getBadgeStyleCSS(s);

        let dotColor = "#94a3b8";
        let textColor = isDarkTheme() ? "#94a3b8" : "#64748b";
        if (row.statusType === "ON_SHIFT") {
          dotColor = "#16a34a";
          textColor = isDarkTheme() ? "#86efac" : "#15803d";
        } else if (row.statusType === "UPCOMING") {
          dotColor = "#d97706";
          textColor = isDarkTheme() ? "#fcd34d" : "#b45309";
        } else if (row.statusType === "ONCALL") {
          dotColor = "#a855f7";
          textColor = isDarkTheme() ? "#d8b4fe" : "#6b21a8";
        }

        return `
          <tr>
            <td>
              <div class="member-cell">
                <span class="avatar-circle">${escapeHTML(getInitials(row.emp.name))}</span>
                <div>
                  <span class="member-name">${escapeHTML(row.emp.name)}</span>
                  <span class="member-role">${escapeHTML(row.emp.id)} &middot; ${escapeHTML(row.emp.role)}</span>
                </div>
              </div>
            </td>
            <td><span class="team-pill-tag">${escapeHTML(row.emp.team)}</span></td>
            <td>
              <span class="shift-pill-inline" style="${badgeStyle}">${escapeHTML(s ? s.code : row.code)}</span>
              <span class="shift-timing-line">${escapeHTML(s ? s.label : "")}${s && s.start ? " &middot; " + escapeHTML(combinedTiming) : ""}</span>
            </td>
            <td>
              <span class="status-dot-label" style="color:${textColor};">
                <span class="status-dot" style="background:${dotColor};"></span>
                ${escapeHTML(row.statusLabel)}
              </span>
            </td>
          </tr>
        `;
      }).join("");
    }
  }

  function createRosterCellBadge(code, emp, isActive, isDimmed) {
    const def = getEffectiveShift(code, emp);
    const styleCSS = getBadgeStyleCSS(def);
    const extraCls = [
      isActive ? "is-active-cell" : "",
      isDimmed ? "is-dimmed-cell" : ""
    ].filter(Boolean).join(" ");

    if (!def) {
      return `<span class="shift-badge${extraCls ? " " + extraCls : ""}" style="${styleCSS}">${escapeHTML(code || "-")}</span>`;
    }
    return `<span class="shift-badge${extraCls ? " " + extraCls : ""}" style="${styleCSS}">${escapeHTML(def.code)}</span>`;
  }

  function renderMonthlyRoster(snapshot) {
    const monthKey = state.selectedMonth;
    const daysCount = getDaysInMonth(monthKey);
    const [yearNum, monthNum] = monthKey.split("-").map(Number);
    const monthEmps = state.parsedMonths[monthKey] || [];
    const teams = getUniqueTeams(monthEmps);

    const mSelect = document.getElementById("monthSelect");
    mSelect.innerHTML = state.availableMonths
      .map((k) => `<option value="${k}">${escapeHTML(getMonthLabel(k))}</option>`)
      .join("");
    mSelect.value = monthKey;

    const mIdx = state.availableMonths.indexOf(monthKey);
    document.getElementById("prevMonthBtn").disabled = mIdx <= 0;
    document.getElementById("nextMonthBtn").disabled = mIdx === -1 || mIdx >= state.availableMonths.length - 1;

    const tSelect = document.getElementById("rosterTeamFilter");
    tSelect.innerHTML = `<option value="ALL">All Teams (${teams.length})</option>` +
      teams.map((t) => `<option value="${escapeHTML(t)}">${escapeHTML(t)}</option>`).join("");
    if (teams.includes(state.rosterTeam)) tSelect.value = state.rosterTeam;
    else state.rosterTeam = "ALL";

    const sSelect = document.getElementById("rosterShiftFilter");
    if (sSelect) sSelect.value = state.rosterShift;

    document.getElementById("shiftLegend").innerHTML = Object.keys(state.shifts).map((k) => {
      const s = state.shifts[k];
      const hrs = s.start && s.end ? `(${s.start}–${s.end} IST / ${getAusTimingText(s)})` : "";
      return `
        <div class="legend-item">
          ${createRosterCellBadge(s.code, null, false, false)}
          <span><strong>${escapeHTML(s.label)}</strong> ${escapeHTML(hrs)}</span>
        </div>
      `;
    }).join("");

    const isCurrentMonth = monthKey === snapshot.todayKey;
    const weekendSet = new Set();
    let theadHTML = `<tr><th class="col-emp">Employee</th><th class="col-team">Team</th>`;

    for (let d = 1; d <= daysCount; d++) {
      const dt = new Date(yearNum, monthNum - 1, d);
      const wk = dt.getDay();
      const isWknd = wk === 0 || wk === 6;
      if (isWknd) weekendSet.add(d);
      const isToday = isCurrentMonth && d === snapshot.todayDay;
      const cls = [isWknd ? "is-weekend" : "", isToday ? "is-today" : ""].filter(Boolean).join(" ");
      theadHTML += `<th class="${cls}"><span class="th-day-num">${pad2(d)}</span><span class="th-day-wk">${WEEKDAYS_SHORT[wk]}</span></th>`;
    }
    theadHTML += `</tr>`;
    document.getElementById("rosterThead").innerHTML = theadHTML;

    const filtered = getFilteredRosterEmployees(monthKey, snapshot);
    const exportBtn = document.getElementById("rosterExportBtn");
    if (exportBtn) {
      exportBtn.disabled = filtered.length === 0;
      exportBtn.textContent = filtered.length > 0
        ? `\u21E9 Export filtered CSV (${filtered.length})`
        : "\u21E9 Export filtered CSV";
    }

    const tbody = document.getElementById("rosterTbody");
    if (filtered.length === 0) {
      tbody.innerHTML = `<tr><td colspan="${daysCount + 2}" class="muted-text" style="padding:24px;text-align:center;">No employees match the selected filters.</td></tr>`;
    } else {
      const hasShiftFilter = state.rosterShift !== "ALL";
      const shiftFilterShort = SHIFT_FILTER_LABELS[state.rosterShift] || state.rosterShift;

      tbody.innerHTML = filtered.map((emp) => {
        const rKey = empRowKey(emp);
        const matchedDaysCount = hasShiftFilter
          ? getEmployeeMatchedDaysInMonth(emp, daysCount, state.rosterShift).length
          : 0;
        const countPillHTML = hasShiftFilter
          ? `<span class="match-count-pill">${matchedDaysCount} &times; ${escapeHTML(shiftFilterShort)}</span>`
          : "";

        let tr = `<tr>
          <td class="col-emp">
            <span class="member-name">${escapeHTML(emp.name)}</span>
            <span class="member-role">${escapeHTML(emp.id)} &middot; ${escapeHTML(emp.role)}</span>
            ${countPillHTML}
          </td>
          <td class="col-team"><span class="team-pill-tag">${escapeHTML(emp.team)}</span></td>`;

        for (let d = 1; d <= daysCount; d++) {
          const code = emp.days[d] || "-";
          const isWknd = weekendSet.has(d);
          const isToday = isCurrentMonth && d === snapshot.todayDay;
          const isActive = snapshot.activeCellKeys.has(`${monthKey}|${rKey}|${d}`);
          const isDimmed = hasShiftFilter && (code === "-" || !doesCodeMatchShiftFilter(code, state.rosterShift));
          const cls = [isWknd ? "is-weekend" : "", isToday ? "is-today" : ""].filter(Boolean).join(" ");
          tr += `<td class="${cls}">${createRosterCellBadge(code, emp, isActive, isDimmed)}</td>`;
        }
        tr += `</tr>`;
        return tr;
      }).join("");
    }

    const activeFilterSummary = state.rosterShift !== "ALL"
      ? ` · Filtered by ${SHIFT_FILTER_LABELS[state.rosterShift] || state.rosterShift}`
      : "";
    document.getElementById("rosterCountInfo").textContent =
      `Showing ${filtered.length} of ${monthEmps.length} roster assignments · ${getMonthLabel(monthKey)}${activeFilterSummary}`;
  }

  function renderProjectTeamsView(snapshot) {
    const baseRoster = snapshot.todayRoster.length > 0 ? snapshot.todayRoster : getReferenceEmployees(snapshot);
    const teams = getUniqueTeams(baseRoster);

    if (!state.selectedDirectoryTeam || !teams.includes(state.selectedDirectoryTeam)) {
      state.selectedDirectoryTeam = teams[0] || "";
    }

    const uniqueStaffCount = new Set(baseRoster.map((e) => e.id)).size;
    document.getElementById("teamsDirSubtitle").textContent =
      `${teams.length} project teams · ${uniqueStaffCount} scheduled employees · Click any team card to inspect members & group mail`;

    const grid = document.getElementById("teamsCardsGrid");
    grid.innerHTML = teams.map((teamName) => {
      const scheduledMembers = baseRoster.filter((e) => e.team === teamName);
      const extras = getDirectoryExtrasForTeam(teamName, baseRoster);
      const totalMembersCount = scheduledMembers.length + extras.length;
      const onShiftCount = snapshot.activeNow.filter((a) => a.emp.team === teamName).length;
      const isSelected = teamName === state.selectedDirectoryTeam;
      const subCountNote = extras.length > 0
        ? `${scheduledMembers.length} scheduled + ${extras.length} ${extras[0].badgeLabel}`
        : `${totalMembersCount} team members`;

      const groupMail = state.teamGroupEmails[teamName] || "";
      const groupMailLineHTML = groupMail
        ? `<div style="margin-top:8px;padding-top:8px;border-top:1px solid var(--border-light);font-size:11.5px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;" title="Group Mail: ${escapeHTML(groupMail)}">&#9993; ${escapeHTML(groupMail)}</div>`
        : "";

      return `
        <button type="button" class="team-dir-card${isSelected ? " selected" : ""}" data-dir-team="${escapeHTML(teamName)}">
          <div class="team-dir-top">
            <span class="team-initial-box">${escapeHTML(getTeamBadgeCode(teamName))}</span>
            <span class="sidebar-arrow">&rsaquo;</span>
          </div>
          <div class="team-dir-name">${escapeHTML(teamName)}</div>
          <div class="team-dir-count">${escapeHTML(subCountNote)}</div>
          <div class="team-dir-active">
            <span class="status-dot" style="background:${onShiftCount > 0 ? "#16a34a" : "#94a3b8"};"></span>
            <span style="color:${onShiftCount > 0 ? (isDarkTheme() ? "#86efac" : "#15803d") : "#94a3b8"};">${onShiftCount} on shift now</span>
          </div>
          ${groupMailLineHTML}
        </button>
      `;
    }).join("");

    grid.querySelectorAll(".team-dir-card").forEach((card) => {
      card.addEventListener("click", () => {
        state.selectedDirectoryTeam = card.getAttribute("data-dir-team");
        renderProjectTeamsView(snapshot);
      });
    });

    const selTeam = state.selectedDirectoryTeam;
    const scheduledMembers = baseRoster.filter((e) => e.team === selTeam);
    const extraMembers = getDirectoryExtrasForTeam(selTeam, baseRoster);
    const teamMembers = scheduledMembers.concat(extraMembers);

    document.getElementById("selectedTeamHeading").textContent = `${selTeam} — Team members`;

    const metaCountStr = extraMembers.length > 0
      ? `${scheduledMembers.length} shift-rostered members + ${extraMembers.length} ${extraMembers[0].badgeLabel} specialists`
      : `${teamMembers.length} members in active roster`;

    const selGroupEmail = state.teamGroupEmails[selTeam] || "";
    const metaEl = document.getElementById("selectedTeamMeta");
    if (selGroupEmail) {
      const pillBg = isDarkTheme() ? "#172544" : "#eef2ff";
      const pillBorder = isDarkTheme() ? "#2b4170" : "#c7d2fe";
      const pillText = isDarkTheme() ? "#bfdbfe" : "var(--vocus-royal)";
      metaEl.innerHTML = `
        <span>${escapeHTML(metaCountStr)}</span>
        <span style="margin:0 6px;">&middot;</span>
        <span style="display:inline-flex;align-items:center;gap:5px;padding:2px 9px;border-radius:999px;background:${pillBg};border:1px solid ${pillBorder};font-size:12px;">
          <strong>Group Mail:</strong>
          <a href="mailto:${escapeHTML(selGroupEmail)}" style="color:${pillText};text-decoration:none;font-weight:600;">${escapeHTML(selGroupEmail)}</a>
        </span>
      `;
    } else {
      metaEl.textContent = metaCountStr;
    }

    const q = state.teamMemberSearch.trim().toLowerCase();
    const filteredMembers = teamMembers.filter((m) =>
      !q || `${m.name} ${m.role} ${m.id} ${m.badgeLabel || ""}`.toLowerCase().includes(q)
    );

    const listEl = document.getElementById("selectedTeamMembersList");
    if (filteredMembers.length === 0) {
      listEl.innerHTML = `<p class="muted-text" style="padding:12px 0;">No matching team members found.</p>`;
    } else {
      listEl.innerHTML = filteredMembers.map((emp) => {
        if (emp.isDirectoryExtra) {
          return `
            <div class="member-list-row">
              <div class="member-cell">
                <span class="avatar-circle">${escapeHTML(getInitials(emp.name))}</span>
                <div>
                  <span class="member-name">${escapeHTML(emp.name)}</span>
                  <span class="member-role">${escapeHTML(emp.id)} &middot; ${escapeHTML(emp.role)}</span>
                </div>
              </div>
              <span class="status-pill-badge pill-upcoming">${escapeHTML(emp.badgeLabel || "Project Unit")}</span>
            </div>
          `;
        }

        const todayEntry = snapshot.todayRows.find((r) => empRowKey(r.emp) === empRowKey(emp));
        const s = todayEntry ? todayEntry.shift : null;
        const shiftDesc = s
          ? `${s.label}${s.start ? " (" + s.start + "–" + s.end + " IST | " + getAusTimingText(s) + ")" : ""}`
          : "Not scheduled today";

        let pillClass = "pill-ended";
        let pillText = "Shift ended";
        if (todayEntry) {
          if (todayEntry.statusType === "ON_SHIFT") {
            pillClass = "pill-onshift";
            pillText = "On shift";
          } else if (todayEntry.statusType === "UPCOMING") {
            pillClass = "pill-upcoming";
            pillText = "Upcoming";
          } else if (todayEntry.statusType === "ONCALL") {
            pillClass = "pill-upcoming";
            pillText = "On-Call";
          } else if (s && !s.isWorking) {
            pillClass = "pill-off";
            pillText = s.label;
          }
        }

        return `
          <div class="member-list-row">
            <div class="member-cell">
              <span class="avatar-circle">${escapeHTML(getInitials(emp.name))}</span>
              <div>
                <span class="member-name">${escapeHTML(emp.name)}</span>
                <span class="member-role">${escapeHTML(emp.id)} &middot; ${escapeHTML(emp.role)} &middot; ${escapeHTML(shiftDesc)}</span>
              </div>
            </div>
            <span class="status-pill-badge ${pillClass}">${escapeHTML(pillText)}</span>
          </div>
        `;
      }).join("");
    }
  }

  function renderContactsView(snapshot) {
    const combinedMap = new Map();

    Object.keys(state.contacts).forEach((id) => {
      const c = state.contacts[id];
      if (c && c.name) {
        const filterTeams = Array.isArray(c.contactTeams)
          ? c.contactTeams
          : (Array.isArray(c.teams) ? c.teams : [c.team || "Operations"]);
        combinedMap.set(id, {
          id,
          name: c.name,
          team: c.team || "Operations",
          teams: filterTeams,
          role: c.role || "Associate",
          pinned: Boolean(c.pinned),
          badgeLabel: c.badgeLabel || ""
        });
      }
    });

    getReferenceEmployees(snapshot).forEach((emp) => {
      if (!combinedMap.has(emp.id)) {
        combinedMap.set(emp.id, {
          id: emp.id,
          name: emp.name,
          team: emp.team,
          teams: [emp.team],
          role: emp.role,
          pinned: false,
          badgeLabel: ""
        });
      }
    });

    const allPeople = Array.from(combinedMap.values()).sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return 0;
    });

    const teamFilterSet = new Set();
    allPeople.forEach((p) => {
      p.teams.forEach((t) => { if (t) teamFilterSet.add(t); });
    });
    const teams = Array.from(teamFilterSet).sort();

    const cSelect = document.getElementById("contactTeamFilter");
    cSelect.innerHTML = `<option value="ALL">All teams (${teams.length})</option>` +
      teams.map((t) => `<option value="${escapeHTML(t)}">${escapeHTML(t)}</option>`).join("");
    if (teams.includes(state.contactTeam)) cSelect.value = state.contactTeam;
    else state.contactTeam = "ALL";

    const q = state.contactSearch.trim().toLowerCase();
    const filtered = allPeople.filter((emp) => {
      if (state.contactTeam !== "ALL" && emp.team !== state.contactTeam && !emp.teams.includes(state.contactTeam)) {
        return false;
      }
      const cInfo = state.contacts[emp.id] || {};
      const hay = `${emp.name} ${emp.id} ${emp.role} ${emp.team} ${emp.badgeLabel || ""} ${cInfo.email || ""} ${cInfo.secondaryEmail || ""} ${cInfo.phone || ""}`.toLowerCase();
      return !q || hay.includes(q);
    });

    const grid = document.getElementById("contactsGrid");
    if (filtered.length === 0) {
      grid.innerHTML = `<p class="muted-text">No contacts match your search.</p>`;
      return;
    }

    grid.innerHTML = filtered.map((emp) => {
      const cInfo = state.contacts[emp.id] || {};
      const emailHTML = cInfo.email
        ? `<span>${escapeHTML(cInfo.email)}</span>`
        : `<span class="pending-text">Vocus email pending</span>`;
      const secEmailHTML = cInfo.secondaryEmail
        ? `<div class="contact-line"><span>&#9993;</span><span class="muted-text">${escapeHTML(cInfo.secondaryEmail)}</span></div>`
        : "";
      const phoneHTML = cInfo.phone
        ? `<span>${escapeHTML(cInfo.phone)}</span>`
        : `<span class="pending-text">Business phone pending</span>`;

      const isOnShift = snapshot.activeIdSet.has(emp.id);
      const pinnedCardStyle = emp.pinned
        ? (isDarkTheme()
            ? "border:1.5px solid #93c5fd;box-shadow:0 0 0 2px rgba(147,197,253,0.14);"
            : "border:1.5px solid #93c5fd;background:#f0f7ff;")
        : "";

      let rightBadgeHTML = "";
      if (emp.pinned) {
        rightBadgeHTML = `<span class="status-pill-badge pill-upcoming">${escapeHTML(emp.badgeLabel || "Delivery Partner")}</span>`;
      } else if (isOnShift) {
        rightBadgeHTML = `<span class="status-pill-badge pill-onshift">On shift</span>`;
      }

      const subLine = emp.pinned
        ? `${emp.team} · ${emp.id}`
        : `${emp.team} · ${emp.role} · ${emp.id}`;

      return `
        <div class="contact-card" style="${pinnedCardStyle}">
          <div class="contact-card-head">
            <div class="member-cell">
              <span class="avatar-circle">${escapeHTML(getInitials(emp.name))}</span>
              <div>
                <span class="member-name">${escapeHTML(emp.name)}</span>
                <span class="member-role">${escapeHTML(subLine)}</span>
              </div>
            </div>
            ${rightBadgeHTML}
          </div>
          <div class="contact-info-lines">
            <div class="contact-line"><span>&#9993;</span>${emailHTML}</div>
            ${secEmailHTML}
            <div class="contact-line"><span>&#9742;</span>${phoneHTML}</div>
          </div>
        </div>
      `;
    }).join("");
  }

  function renderEscalationView() {
    const q = state.escalationSearch.trim().toLowerCase();

    const escTbody = document.getElementById("escalationMatrixTbody");
    if (escTbody) {
      const filteredEsc = state.escalationMatrix.filter((row) => {
        if (!q) return true;
        const l2Str = (row.l2Leads || []).map((p) => `${p.name} ${p.email}`).join(" ");
        const l3Str = (row.l3Managers || []).map((p) => `${p.name} ${p.email}`).join(" ");
        return `${row.team} ${row.matchTeam || ""} ${row.l1Email} ${l2Str} ${l3Str}`.toLowerCase().includes(q);
      });

      if (filteredEsc.length === 0) {
        escTbody.innerHTML = `<tr><td colspan="4" class="muted-text" style="padding:20px;text-align:center;">No escalation paths match your filter.</td></tr>`;
      } else {
        escTbody.innerHTML = filteredEsc.map((row) => {
          const l2HTML = (row.l2Leads || []).map((p) =>
            `<span class="esc-lead-item"><strong>${escapeHTML(p.name)}</strong> (<a class="esc-link" href="mailto:${escapeHTML(p.email)}">${escapeHTML(p.email)}</a>)</span>`
          ).join("");
          const l3HTML = (row.l3Managers || []).map((p) =>
            `<span class="esc-lead-item"><strong>${escapeHTML(p.name)}</strong> (<a class="esc-link" href="mailto:${escapeHTML(p.email)}">${escapeHTML(p.email)}</a>)</span>`
          ).join("");

          return `
            <tr>
              <td><span class="team-pill-tag" style="font-size:12px;">${escapeHTML(row.team)}</span></td>
              <td><a class="esc-link" href="mailto:${escapeHTML(row.l1Email)}">${escapeHTML(row.l1Email)}</a></td>
              <td>${l2HTML}</td>
              <td>${l3HTML}</td>
            </tr>
          `;
        }).join("");
      }
    }

    const hierTbody = document.getElementById("hierarchyContactsTbody");
    if (hierTbody) {
      const filteredHier = state.hierarchyContacts.filter((item) => {
        if (!q) return true;
        return `${item.designation} ${item.person} ${item.email} ${item.category || ""}`.toLowerCase().includes(q);
      });

      if (filteredHier.length === 0) {
        hierTbody.innerHTML = `<tr><td colspan="3" class="muted-text" style="padding:20px;text-align:center;">No key contacts match your filter.</td></tr>`;
      } else {
        hierTbody.innerHTML = filteredHier.map((item) => {
          const catBadge = item.category
            ? `<span class="hierarchy-cat-badge">${escapeHTML(item.category)}</span>`
            : "";
          return `
            <tr>
              <td><strong>${escapeHTML(item.designation)}</strong>${catBadge}</td>
              <td>
                <div class="member-cell">
                  <span class="avatar-circle">${escapeHTML(getInitials(item.person.replace(/\(.*?\)/g, "")))}</span>
                  <span class="member-name">${escapeHTML(item.person)}</span>
                </div>
              </td>
              <td><a class="esc-link" href="mailto:${escapeHTML(item.email)}">${escapeHTML(item.email)}</a></td>
            </tr>
          `;
        }).join("");
      }
    }
  }

  function renderShiftGuide() {
    const grid = document.getElementById("shiftGuideGrid");
    grid.innerHTML = Object.keys(state.shifts).map((k) => {
      const s = state.shifts[k];

      let timingBlockHTML = "";
      if (s.start && s.end) {
        const istStr = `${s.start} – ${s.end} IST`;
        const ausStr = getAusTimingText(s);
        timingBlockHTML = `
          <div style="display:flex;flex-direction:column;gap:4px;padding:8px 10px;background:var(--bg-subtle);border:1px solid var(--border-light);border-radius:6px;margin:2px 0;">
            <div style="display:flex;justify-content:space-between;font-size:12.5px;">
              <span style="color:var(--text-muted);font-weight:600;">India (IST)</span>
              <strong style="color:var(--text-primary);font-variant-numeric:tabular-nums;">${escapeHTML(istStr)}</strong>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:12.5px;">
              <span style="color:var(--text-muted);font-weight:600;">Australia</span>
              <strong style="color:var(--vocus-royal);font-variant-numeric:tabular-nums;">${escapeHTML(ausStr)}</strong>
            </div>
          </div>
        `;
      } else {
        const nonWorkText = s.isOnCall ? "Standby / Escalation Coverage" : "Non-working classification";
        timingBlockHTML = `<div style="font-weight:600;font-size:13px;color:var(--text-primary);">${escapeHTML(nonWorkText)}</div>`;
      }

      return `
        <div class="guide-card">
          <div class="guide-card-top">
            <strong style="font-size:15px;color:var(--vocus-royal);">${escapeHTML(s.label)}</strong>
            ${createRosterCellBadge(s.code, null, false, false)}
          </div>
          ${timingBlockHTML}
          <p class="muted-text" style="font-size:12.5px;">${escapeHTML(s.description || "")}</p>
        </div>
      `;
    }).join("");
  }

  function switchView(viewName) {
    state.activeView = viewName;
    document.querySelectorAll(".view-section").forEach((sec) => {
      sec.classList.toggle("hidden", sec.id !== `view-${viewName}`);
    });
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
    });
    document.getElementById("breadcrumbCurrent").textContent = VIEW_TITLES[viewName] || "Overview";
    document.getElementById("sidebar").classList.remove("open");
    refreshAll();
  }

  function refreshAll() {
    if (!state.unlocked) return;
    updateClocks();
    const snapshot = computeLiveSnapshot();
    renderSidebarTeams(snapshot);
    renderOverview(snapshot);
    renderMonthlyRoster(snapshot);
    renderProjectTeamsView(snapshot);
    renderContactsView(snapshot);
    renderEscalationView();
    renderShiftGuide();
    renderPortalAdminFooter();
  }

  function lockPortalNow() {
    clearSessionConfig();
    state.unlocked = false;
    state.contacts = {};
    state.parsedMonths = {};
    state.availableMonths = [];
    state.escalationMatrix = [];
    state.hierarchyContacts = [];

    const clearIds = [
      "sidebarTeamsList", "teamCoverageList", "handoverContainer",
      "todayRosterTbody", "rosterThead", "rosterTbody", "teamsCardsGrid",
      "selectedTeamMembersList", "contactsGrid", "escalationMatrixTbody",
      "hierarchyContactsTbody", "shiftGuideGrid"
    ];
    clearIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = "";
    });

    const appShell = document.getElementById("appShell");
    const gate = document.getElementById("authGateOverlay");
    const lockBtn = document.getElementById("lockPortalBtn");
    const passInput = document.getElementById("authPasscodeInput");
    const errBox = document.getElementById("authErrorMsg");

    if (appShell) appShell.classList.add("hidden");
    if (lockBtn) lockBtn.classList.add("hidden");
    if (errBox) errBox.classList.add("hidden");
    if (gate) gate.classList.remove("hidden");
    if (passInput) {
      passInput.value = "";
      passInput.focus();
    }
  }

  function bindWorkspaceEvents() {
    if (state.eventsBound) return;
    state.eventsBound = true;

    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => switchView(btn.getAttribute("data-view")));
    });

    document.getElementById("mobileMenuBtn").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.getElementById("overviewTeamSelect").addEventListener("change", (e) => {
      state.overviewTeam = e.target.value;
      refreshAll();
    });

    document.getElementById("gotoMonthlyRosterBtn").addEventListener("click", () => {
      if (state.overviewTeam !== "ALL") state.rosterTeam = state.overviewTeam;
      switchView("roster");
    });

    document.getElementById("monthSelect").addEventListener("change", (e) => {
      state.selectedMonth = e.target.value;
      refreshAll();
    });

    document.getElementById("prevMonthBtn").addEventListener("click", () => {
      const idx = state.availableMonths.indexOf(state.selectedMonth);
      if (idx > 0) {
        state.selectedMonth = state.availableMonths[idx - 1];
        refreshAll();
      }
    });

    document.getElementById("nextMonthBtn").addEventListener("click", () => {
      const idx = state.availableMonths.indexOf(state.selectedMonth);
      if (idx !== -1 && idx < state.availableMonths.length - 1) {
        state.selectedMonth = state.availableMonths[idx + 1];
        refreshAll();
      }
    });

    document.getElementById("currentMonthBtn").addEventListener("click", () => {
      const curKey = formatMonthKey(getNowInIST());
      if (state.availableMonths.includes(curKey)) state.selectedMonth = curKey;
      refreshAll();
    });

    document.getElementById("rosterTeamFilter").addEventListener("change", (e) => {
      state.rosterTeam = e.target.value;
      refreshAll();
    });

    document.getElementById("rosterDutyFilter").addEventListener("change", (e) => {
      state.rosterDuty = e.target.value;
      refreshAll();
    });

    const shiftFilterEl = document.getElementById("rosterShiftFilter");
    if (shiftFilterEl) {
      shiftFilterEl.addEventListener("change", (e) => {
        state.rosterShift = e.target.value;
        refreshAll();
      });
    }

    document.getElementById("rosterSearchInput").addEventListener("input", (e) => {
      state.rosterSearch = e.target.value;
      refreshAll();
    });

    document.getElementById("rosterResetBtn").addEventListener("click", () => {
      state.rosterTeam = "ALL";
      state.rosterDuty = "ALL";
      state.rosterShift = "ALL";
      state.rosterSearch = "";
      document.getElementById("rosterDutyFilter").value = "ALL";
      if (shiftFilterEl) shiftFilterEl.value = "ALL";
      document.getElementById("rosterSearchInput").value = "";
      refreshAll();
    });

    const exportBtn = document.getElementById("rosterExportBtn");
    if (exportBtn) {
      exportBtn.addEventListener("click", exportFilteredRosterCSV);
    }

    document.getElementById("teamMemberSearch").addEventListener("input", (e) => {
      state.teamMemberSearch = e.target.value;
      refreshAll();
    });

    document.getElementById("openTeamInRosterBtn").addEventListener("click", () => {
      if (state.selectedDirectoryTeam) state.rosterTeam = state.selectedDirectoryTeam;
      switchView("roster");
    });

    const openEscBtn = document.getElementById("openTeamEscalationBtn");
    if (openEscBtn) {
      openEscBtn.addEventListener("click", () => {
        state.escalationSearch = state.selectedDirectoryTeam || "";
        const escInput = document.getElementById("escalationSearchInput");
        if (escInput) escInput.value = state.escalationSearch;
        switchView("escalation");
      });
    }

    document.getElementById("contactSearchInput").addEventListener("input", (e) => {
      state.contactSearch = e.target.value;
      refreshAll();
    });

    document.getElementById("contactTeamFilter").addEventListener("change", (e) => {
      state.contactTeam = e.target.value;
      refreshAll();
    });

    const escSearchInput = document.getElementById("escalationSearchInput");
    if (escSearchInput) {
      escSearchInput.addEventListener("input", (e) => {
        state.escalationSearch = e.target.value;
        renderEscalationView();
      });
    }
  }

  function launchPortalWithConfig(cfg) {
    state.shifts = cfg.shifts || {};
    state.teamOverrides = cfg.teamShiftOverrides || {};
    state.teamShortCodes = cfg.teamShortCodes || {};
    state.teamGroupEmails = cfg.teamGroupEmails || {};
    state.escalationMatrix = cfg.escalationMatrix || [];
    state.hierarchyContacts = cfg.hierarchyContacts || [];
    state.portalAdmin = cfg.portalAdmin || null;
    state.csocAliases = cfg.csocAliases || {};
    state.contacts = cfg.contacts || {};
    state.parsedMonths = {};

    if (cfg.portalName) document.getElementById("portalTitle").textContent = cfg.portalName;

    Object.keys(cfg.months || {}).forEach((mKey) => {
      state.parsedMonths[mKey] = parseMonthBlock(mKey, cfg.months[mKey]);
    });

    state.availableMonths = Object.keys(state.parsedMonths).sort();
    const curMonthKey = formatMonthKey(getNowInIST());
    state.selectedMonth = state.availableMonths.includes(curMonthKey)
      ? curMonthKey
      : (state.availableMonths[state.availableMonths.length - 1] || "");

    state.unlocked = true;

    const gate = document.getElementById("authGateOverlay");
    const appShell = document.getElementById("appShell");
    const lockBtn = document.getElementById("lockPortalBtn");
    if (gate) gate.classList.add("hidden");
    if (appShell) appShell.classList.remove("hidden");
    if (lockBtn && state.isEncryptedMode) lockBtn.classList.remove("hidden");

    bindWorkspaceEvents();
    refreshAll();

    if (!state.timersStarted) {
      state.timersStarted = true;
      setInterval(updateClocks, 1000);
      setInterval(refreshAll, 30000);
    }
  }

  function bindGlobalHeaderAndAuthEvents() {
    if (state.authEventsBound) return;
    state.authEventsBound = true;

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        applyTheme(isDarkTheme() ? "light" : "dark");
        if (state.unlocked) refreshAll();
      });
    }

    const lockBtn = document.getElementById("lockPortalBtn");
    if (lockBtn) {
      lockBtn.addEventListener("click", lockPortalNow);
    }

    const visBtn = document.getElementById("authToggleVisBtn");
    const passInput = document.getElementById("authPasscodeInput");
    if (visBtn && passInput) {
      visBtn.addEventListener("click", () => {
        const isPw = passInput.type === "password";
        passInput.type = isPw ? "text" : "password";
        visBtn.textContent = isPw ? "Hide" : "Show";
      });
    }

    const form = document.getElementById("authUnlockForm");
    if (form) {
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const errBox = document.getElementById("authErrorMsg");
        const submitBtn = document.getElementById("authUnlockBtn");
        const code = passInput ? passInput.value : "";

        if (!code) return;
        if (errBox) errBox.classList.add("hidden");
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Decrypting roster...";
        }

        try {
          const cfg = await decryptRosterPayload(window.ENCRYPTED_ROSTER_PAYLOAD, code);
          saveSessionConfig(window.ENCRYPTED_ROSTER_PAYLOAD, cfg);
          if (passInput) passInput.value = "";
          launchPortalWithConfig(cfg);
        } catch (err) {
          if (errBox) {
            errBox.textContent = err && err.message === "INVALID_PASSCODE"
              ? "Incorrect passcode. Please verify with the Portal Admin and try again."
              : (err.message || "Unable to decrypt roster payload.");
            errBox.classList.remove("hidden");
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = "Unlock portal &rarr;";
          }
        }
      });
    }
  }

  function init() {
    applyTheme(readSavedTheme());
    bindGlobalHeaderAndAuthEvents();

    if (window.ENCRYPTED_ROSTER_PAYLOAD && window.ENCRYPTED_ROSTER_PAYLOAD.ct) {
      state.isEncryptedMode = true;
      const cachedCfg = loadSessionConfig(window.ENCRYPTED_ROSTER_PAYLOAD);
      if (cachedCfg) {
        launchPortalWithConfig(cachedCfg);
        return;
      }

      const gate = document.getElementById("authGateOverlay");
      const passInput = document.getElementById("authPasscodeInput");
      if (gate) gate.classList.remove("hidden");
      if (passInput) passInput.focus();
      return;
    }

    if (window.ROSTER_CONFIG && window.ROSTER_CONFIG.months) {
      state.isEncryptedMode = false;
      launchPortalWithConfig(window.ROSTER_CONFIG);
      return;
    }

    const appShell = document.getElementById("appShell");
    const banner = document.getElementById("statusBanner");
    if (appShell) appShell.classList.remove("hidden");
    if (banner) {
      banner.textContent = "Error loading roster-data.js. Verify it is saved in the same folder as index.html.";
      banner.classList.remove("hidden");
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();