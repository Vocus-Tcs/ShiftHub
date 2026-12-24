window.ROSTER_CONFIG = {
  portalName: "ShiftHub",

  portalAdmin: {
    name: "Surya Kiran Gorapalli",
    role: "Portal Admin",
    email: "suryakiran.gorapalli@tcs.com",
    note: "For shift roster updates or contact detail corrections, please contact"
  },

  teamShortCodes: {
    "AAPT JIRA": "JR",
    "Automic, SNSG, Kafka & MFT": "AM",
    "FSU Vision Systems": "FS",
    "PIPE & Vocus IT CSOC Ops": "CS",
    "PIPE BI Applications": "BI",
    "PIPE IT Service Desk": "IT",
    "PIPE Salesforce": "SF",
    "PIPE User Access Management": "UA"
  },

  teamGroupEmails: {
    "AAPT JIRA": "vocus.aaptjirasupport@tcs.com",
    "Automic, SNSG, Kafka & MFT": "vocus.opssupport@tcs.com",
    "PIPE BI Applications": "dl_bi_vocus_tcs_ops@corp.aapt.com.au",
    "PIPE & Vocus IT CSOC Ops": "vocus.csocops@tcs.com",
    "FSU Vision Systems": "FSU.Operations@tcs.com",
    "PIPE IT Service Desk": "VocusPIPE.ITservicedesk@TCS.com",
    "PIPE Salesforce": "egw.salesforcesupport@corp.aapt.com.au",
    "PIPE User Access Management": "vocus.uamsupport@tcs.com"
  },

  escalationMatrix: [
    {
      team: "Automic, SNSG, Kafka & MFT",
      matchTeam: "Automic, SNSG, Kafka & MFT",
      l1Email: "vocus.opssupport@tcs.com",
      l2Leads: [{ name: "Rohit Meti", email: "rohit.meti@tcs.com" }],
      l3Managers: [{ name: "Raghunandan Sharma", email: "raghunandan.t@tcs.com" }]
    },
    {
      team: "AAPT JIRA",
      matchTeam: "AAPT JIRA",
      l1Email: "vocus.aaptjirasupport@tcs.com",
      l2Leads: [{ name: "Sarat Bandaru", email: "bandaru.1-external@tcs.com" }],
      l3Managers: [{ name: "Raghunandan Sharma", email: "raghunandan.t@tcs.com" }]
    },
    {
      team: "PIPE Salesforce",
      matchTeam: "PIPE Salesforce",
      l1Email: "egw.salesforcesupport@corp.aapt.com.au",
      l2Leads: [{ name: "Chanagala Sandeep Kumar", email: "sandeepkumar.chanagala@tcs.com" }],
      l3Managers: [{ name: "Raghunandan Sharma", email: "raghunandan.t@tcs.com" }]
    },
    {
      team: "PIPE & Vocus IT CSOC Ops",
      matchTeam: "PIPE & Vocus IT CSOC Ops",
      l1Email: "vocus.csocops@tcs.com",
      l2Leads: [{ name: "Sourabh Chauhan", email: "sourabh.chauhan@tcs.com" }],
      l3Managers: [{ name: "Raghunandan Sharma", email: "raghunandan.t@tcs.com" }]
    },
    {
      team: "PIPE BI Applications",
      matchTeam: "PIPE BI Applications",
      l1Email: "dl_bi_vocus_tcs_ops@corp.aapt.com.au",
      l2Leads: [{ name: "Dharani Undinti", email: "dharani.undinti@tcs.com" }],
      l3Managers: [{ name: "Raghunandan Sharma", email: "raghunandan.t@tcs.com" }]
    },
    {
      team: "FSU Vision Systems",
      matchTeam: "FSU Vision Systems",
      l1Email: "FSU.Operations@tcs.com",
      l2Leads: [
        { name: "Sai Sindhura Chintala", email: "saisindhura.chintala@tcs.com" },
        { name: "Manikandan R", email: "manikandan.mani3@tcs.com" }
      ],
      l3Managers: [{ name: "Raghunandan Sharma", email: "raghunandan.t@tcs.com" }]
    },
    {
      team: "PIPE User Access Management",
      matchTeam: "PIPE User Access Management",
      l1Email: "vocus.uamsupport@tcs.com",
      l2Leads: [{ name: "Saisree Vangala", email: "saisree.v@tcs.com" }],
      l3Managers: [{ name: "Raghunandan Sharma", email: "raghunandan.t@tcs.com" }]
    },
    {
      team: "PIPE IT Service Desk",
      matchTeam: "PIPE IT Service Desk",
      l1Email: "VocusPIPE.ITservicedesk@TCS.com",
      l2Leads: [{ name: "Saisree Vangala", email: "saisree.v@tcs.com" }],
      l3Managers: [{ name: "Raghunandan Sharma", email: "raghunandan.t@tcs.com" }]
    }
  ],

  hierarchyContacts: [
    { designation: "Delivery Partner (DP)", person: "Raghunandan Sharma (Raghu)", email: "raghunandan.t@tcs.com", category: "Leadership" },
    { designation: "Service Delivery Manager (SDM)", person: "Raghunandan Sharma (Raghu)", email: "raghunandan.t@tcs.com", category: "Leadership" },
    { designation: "Service Delivery Manager (Onshore)", person: "Sai Sindhura (Sindhu)", email: "saisindhura.chintala@tcs.com", category: "Leadership" },
    { designation: "Human Resources (HR)", person: "Shivangi Singh", email: "shivangi.11@tcs.com", category: "Governance" },
    { designation: "Project Management Officer (PMO)", person: "HemaLatha", email: "s.hemalatha2@tcs.com", category: "Governance" },
    { designation: "Talent & Development Representative (T&D)", person: "Geethalakshmi", email: "m.geethalakshmi@tcs.com", category: "Governance" },
    { designation: "Security Delivery Lead (SDL)", person: "Maddi Manikanta", email: "maddi.manikanta@tcs.com", category: "Compliance" },
    { designation: "Business Continuity Management Lead (BCML)", person: "Dhanya Macharla", email: "dhanya.macharla@tcs.com", category: "Compliance" },
    { designation: "Management Representative (MR)", person: "Maddi Manikanta", email: "maddi.manikanta@tcs.com", category: "Compliance" }
  ],

  shifts: {
    M: {
      code: "M",
      label: "Morning Shift (M)",
      start: "06:00",
      end: "14:00",
      aus: "11:30 – 19:30 AEDT",
      isWorking: true,
      bg: "#dcfce7",
      text: "#15803d",
      border: "#bbf7d0",
      description: "PIPE & Vocus IT CSOC Ops (06:00–14:00 IST / 11:30–19:30 AEDT) & PIPE BI Applications (06:00–15:00 IST / 11:30–20:30 AEDT)."
    },
    A: {
      code: "A",
      label: "Afternoon Shift (A)",
      start: "14:00",
      end: "22:00",
      aus: "19:30 – 03:30 AEDT",
      isWorking: true,
      bg: "#ffe4e6",
      text: "#be123c",
      border: "#fecdd3",
      description: "PIPE & Vocus IT CSOC Ops (14:00–22:00 IST / 19:30–03:30 AEDT) & PIPE BI Applications (14:00–23:00 IST / 19:30–04:30 AEDT)."
    },
    N: {
      code: "N",
      label: "Night Shift (N)",
      start: "22:00",
      end: "06:00",
      aus: "03:30 – 11:30 AEDT",
      isWorking: true,
      bg: "#1e293b",
      text: "#f8fafc",
      border: "#0f172a",
      description: "PIPE & Vocus IT CSOC Ops (22:00–06:00 IST / 03:30–11:30 AEDT) & PIPE BI Applications (22:00–07:00 IST / 03:30–12:30 AEDT)."
    },
    AD: {
      code: "AD",
      label: "All Day (AD)",
      start: "03:30",
      end: "12:30",
      aus: "09:00 – 18:00 AEDT",
      isWorking: true,
      bg: "#e0e7ff",
      text: "#3730a3",
      border: "#c7d2fe",
      description: "CSOC Ops, PIPE BI Applications, PIPE UAM & PIPE IT Service Desk daytime coverage aligned to Australian business hours."
    },
    MS: {
      code: "MS",
      label: "Morning Shift (MS)",
      start: "02:30",
      end: "11:30",
      aus: "08:00 – 17:00 AEDT",
      isWorking: true,
      bg: "#d1fae5",
      text: "#065f46",
      border: "#a7f3d0",
      description: "Automic/SNSG/Kafka/MFT, AAPT JIRA, PIPE UAM & PIPE IT Service Desk (02:30–11:30 IST); PIPE Salesforce (03:30–12:30 IST)."
    },
    MS1: {
      code: "MS1",
      label: "Morning Shift 1 (FSU)",
      start: "02:30",
      end: "11:30",
      aus: "08:00 – 17:00 AEDT",
      isWorking: true,
      bg: "#d1fae5",
      text: "#065f46",
      border: "#a7f3d0",
      description: "FSU Vision Systems Morning Shift 1 coverage (02:30–11:30 IST / 08:00–17:00 AEDT; P1/P2 weekday standby)."
    },
    MS2: {
      code: "MS2",
      label: "Morning Shift 2 (FSU)",
      start: "06:00",
      end: "15:00",
      aus: "11:30 – 20:30 AEDT",
      isWorking: true,
      bg: "#ccfbf1",
      text: "#0f766e",
      border: "#99f6e4",
      description: "FSU Vision Systems Morning Shift 2 coverage (06:00–15:00 IST / 11:30–20:30 AEDT)."
    },
    GS: {
      code: "GS",
      label: "General Shift (GS)",
      start: "05:30",
      end: "14:30",
      aus: "11:00 – 20:00 AEDT",
      isWorking: true,
      bg: "#e0f2fe",
      text: "#0369a1",
      border: "#bae6fd",
      description: "PIPE UAM, PIPE IT Service Desk & PIPE BI Applications (05:30–14:30 IST), AAPT JIRA (05:30–15:30 IST), Automic/MFT & PIPE Salesforce (07:00–16:00 IST)."
    },
    OC: {
      code: "OC",
      label: "On-Call Support",
      start: null,
      end: null,
      aus: null,
      isWorking: false,
      isOnCall: true,
      bg: "#f3e8ff",
      text: "#6b21a8",
      border: "#e9d5ff",
      description: "Weekend & after-hours standby escalation support (Automic/SNSG/Kafka/MFT, FSU Vision Systems & PIPE Salesforce)."
    },
    WO: {
      code: "WO",
      label: "Week Off",
      start: null,
      end: null,
      aus: null,
      isWorking: false,
      bg: "#f1f5f9",
      text: "#64748b",
      border: "#cbd5e1",
      description: "Scheduled weekly rest day."
    },
    CO: {
      code: "CO",
      label: "Comp Off",
      start: null,
      end: null,
      aus: null,
      isWorking: false,
      bg: "#cffafe",
      text: "#0e7490",
      border: "#a5f3fc",
      description: "Compensatory rest day."
    },
    PH: {
      code: "PH",
      label: "Public Holiday",
      start: null,
      end: null,
      aus: null,
      isWorking: false,
      bg: "#ede9fe",
      text: "#5b21b6",
      border: "#ddd6fe",
      description: "Observed regional or national public holiday."
    },
    L: {
      code: "L",
      label: "Leave",
      start: null,
      end: null,
      aus: null,
      isWorking: false,
      bg: "#fef3c7",
      text: "#b45309",
      border: "#fde68a",
      description: "Approved planned or personal leave."
    },
    UL: {
      code: "UL",
      label: "Unplanned Leave",
      start: null,
      end: null,
      aus: null,
      isWorking: false,
      bg: "#fee2e2",
      text: "#991b1b",
      border: "#fecaca",
      description: "Unplanned or emergency leave."
    }
  },

  teamShiftOverrides: {
    "PIPE BI Applications": {
      M:  { start: "06:00", end: "15:00", aus: "11:30 – 20:30 AEDT", label: "Morning (BI)" },
      A:  { start: "14:00", end: "23:00", aus: "19:30 – 04:30 AEDT", label: "Afternoon (BI)" },
      N:  { start: "22:00", end: "07:00", aus: "03:30 – 12:30 AEDT", label: "Night (BI)" },
      AD: { start: "03:30", end: "12:30", aus: "09:00 – 18:00 AEDT", label: "All Day (BI)" },
      GS: { start: "05:30", end: "14:30", aus: "11:00 – 20:00 AEDT", label: "General Shift (BI)" }
    },
    "FSU Vision Systems": {
      MS1: { start: "02:30", end: "11:30", aus: "08:00 – 17:00 AEDT", label: "Morning Shift 1 (FSU)" },
      MS2: { start: "06:00", end: "15:00", aus: "11:30 – 20:30 AEDT", label: "Morning Shift 2 (FSU)" }
    },
    "PIPE Salesforce": {
      MS: { start: "03:30", end: "12:30", aus: "09:00 – 18:00 AEDT", label: "Morning Shift (SF)" },
      GS: { start: "07:00", end: "16:00", aus: "12:30 – 21:30 AEDT", label: "General Shift (SF)" }
    },
    "PIPE User Access Management": {
      MS: { start: "02:30", end: "11:30", aus: "08:00 – 17:00 AEDT", label: "Morning Shift (UAM)" },
      GS: { start: "05:30", end: "14:30", aus: "11:00 – 20:00 AEDT", label: "General Shift (UAM)" },
      AD: { start: "03:30", end: "12:30", aus: "09:00 – 18:00 AEDT", label: "All Day (UAM)" }
    },
    "PIPE IT Service Desk": {
      MS: { start: "02:30", end: "11:30", aus: "08:00 – 17:00 AEDT", label: "Morning Shift (ITSD)" },
      GS: { start: "05:30", end: "14:30", aus: "11:00 – 20:00 AEDT", label: "General Shift (ITSD)" },
      AD: { start: "03:30", end: "12:30", aus: "09:00 – 18:00 AEDT", label: "All Day (ITSD)" }
    },
    "AAPT JIRA": {
      GS: { start: "05:30", end: "15:30", aus: "11:00 – 21:00 AEDT", label: "General Shift (JIRA)" },
      MS: { start: "02:30", end: "11:30", aus: "08:00 – 16:00 AEDT", label: "Morning Shift (JIRA)" }
    },
    "Automic, SNSG, Kafka & MFT": {
      GS: { start: "07:00", end: "16:00", aus: "12:30 – 20:30 AEDT", label: "General Shift (AWS/MFT)" },
      MS: { start: "02:30", end: "11:30", aus: "08:00 – 16:00 AEDT", label: "Morning Shift (AWS/MFT)" }
    },
    "AWS_ONSHORE": {
      GS: { start: "02:30", end: "10:30", aus: "08:00 – 16:00 AEDT", label: "General Shift (Onshore)" }
    }
  },

  csocAliases: {
    "jimil":   { id: "2813615", name: "Jimil Modi", role: "SOC Analyst (Offshore)" },
    "kiran":   { id: "2908540", name: "Kiran Kandhiktla", role: "SOC Analyst (Offshore)" },
    "vandana": { id: "2730598", name: "Vandana Chunchu", role: "SOC Analyst (Offshore)" },
    "dhivya":  { id: "2158450", name: "Dhivya B S", role: "SOC Analyst (Offshore)" },
    "raj":     { id: "3252125", name: "Raj Mehta", role: "SOC Analyst (Offshore)" },
    "sourabh": { id: "1739037", name: "Sourabh Chauhan", role: "CSOC Tech Lead (Offshore)" },
    "surya":   { id: "2858348", name: "Surya Kiran Gorapalli", role: "SOC Analyst (Offshore)" },
    "meghana": { id: "3227749", name: "Yandapalli Jaya Sri Lakshmi Meghana", role: "SOC Analyst (Offshore)" },
    "kuldeep": { id: "3314129", name: "Kuldeep Singh", role: "ELK Migration · CSOC (Offshore)" }
  },

  contacts: {
    "1220444": {
      name: "Raghunandan Sharma",
      team: "Delivery Partner (DP)",
      role: "Delivery Partner",
      email: "TCS-Raghu.Sharma@ext.vocus.net",
      secondaryEmail: "raghunandan.t@tcs.com",
      phone: "(+91) 7702422203",
      pinned: true,
      badgeLabel: "Delivery Partner"
    },

    "1103052": {
      name: "Avadhut Potadar",
      team: "PIPE UAM & PIPE IT Service Desk",
      teams: ["PIPE User Access Management", "PIPE IT Service Desk"],
      role: "Command Center Lead (Offshore)",
      email: "",
      secondaryEmail: "avadhut.potdar@tcs.com",
      phone: "(+91) 9823666774"
    },

    "1739037": {
      name: "Sourabh Chauhan", team: "PIPE & Vocus IT CSOC Ops", role: "CSOC Tech Lead (Offshore)",
      email: "Tcs.schauhan@ext.vocus.net", secondaryEmail: "sourabh.chauhan@tcs.com", phone: "+91 9999694763"
    },
    "2158450": {
      name: "Dhivya B S", team: "PIPE & Vocus IT CSOC Ops", role: "SOC Analyst (Offshore)",
      email: "Tcs.dsrinivasan@ext.vocus.net", secondaryEmail: "d.dhivya4@tcs.com", phone: "+91 6379685228"
    },
    "2730598": {
      name: "Vandana Chunchu", team: "PIPE & Vocus IT CSOC Ops", role: "SOC Analyst (Offshore)",
      email: "TCS.VChunchu@ext.vocus.net", secondaryEmail: "vandana.c1@tcs.com", phone: "+91 8331831675"
    },
    "3252125": {
      name: "Raj Mehta", team: "PIPE & Vocus IT CSOC Ops", role: "SOC Analyst (Offshore)",
      email: "TCS.RMehta@ext.vocus.net", secondaryEmail: "mehtaraj.p@tcs.com", phone: "+91 9979283520"
    },
    "2813615": {
      name: "Jimil Modi", team: "PIPE & Vocus IT CSOC Ops", role: "SOC Analyst (Offshore)",
      email: "TCS.JModi@ext.vocus.net", secondaryEmail: "jimil.modi@tcs.com", phone: "+91 8758205201"
    },
    "2908540": {
      name: "Kiran Kandhiktla", team: "PIPE & Vocus IT CSOC Ops", role: "SOC Analyst (Offshore)",
      email: "Tcs.kkandhiktla@ext.vocus.net", secondaryEmail: "kandhiktlakiran.k@tcs.com", phone: "+91 7386767702"
    },
    "2858348": {
      name: "Surya Kiran Gorapalli", team: "PIPE & Vocus IT CSOC Ops", role: "SOC Analyst (Offshore)",
      email: "TCS-S.Gorapalli@ext.vocus.net", secondaryEmail: "suryakiran.gorapalli@tcs.com", phone: "(+91) 8688643736"
    },
    "3227749": {
      name: "Yandapalli Jaya Sri Lakshmi Meghana", team: "PIPE & Vocus IT CSOC Ops", role: "SOC Analyst (Offshore)",
      email: "TCS-M.Yandapalli@ext.vocus.net", secondaryEmail: "meghana.yandapalli@tcs.com", phone: "(+91) 9491804508"
    },

    "3314129": {
      name: "Kuldeep Singh", team: "PIPE & Vocus IT CSOC Ops", role: "ELK Migration · ArcSight to ELK (Offshore)",
      email: "Tcs.ksingh@ext.vocus.net", secondaryEmail: "kuldeep.singh15@tcs.com", phone: "+91 7880473170",
      badgeLabel: "ELK Migration"
    },
    "3346108": {
      name: "Naveen Reddy", team: "PIPE & Vocus IT CSOC Ops", role: "ELK Migration · ArcSight to ELK (Offshore)",
      email: "TCS-Naveen.reddy@teams.vocus.com.au", secondaryEmail: "snaveen.kumarreddy@tcs.com", phone: "",
      badgeLabel: "ELK Migration"
    },

    "1429879": {
      name: "Rohit Meti", team: "Automic, SNSG, Kafka & MFT", role: "AWS Tech Lead (Onshore)",
      email: "TCS.RMeti@ext.vocus.net", secondaryEmail: "rohit.meti@tcs.com", phone: "(+61) 411542292"
    },
    "2786741": {
      name: "Naveen Sivakumar", team: "Automic, SNSG, Kafka & MFT", role: "Cloud Engineer (Offshore)",
      email: "TCS.NSivakumar@ext.vocus.net", secondaryEmail: "naveen.sivakumar@tcs.com", phone: "(+91) 8220801901"
    },
    "2325924": {
      name: "Kowshika Kesavan", team: "Automic, SNSG, Kafka & MFT", role: "Cloud Engineer (Offshore)",
      email: "Tcs.kkesavan@ext.vocus.net", secondaryEmail: "kowshika.kesavan@tcs.com", phone: "(+91) 9597758858"
    },
    "2269219": {
      name: "Gowri Yadlapalli", team: "Automic, SNSG, Kafka & MFT", role: "Cloud Engineer (Offshore)",
      email: "TCS-Gowri.Yadlapalli@ext.vocus.net", secondaryEmail: "gowri.yadlapalli1@tcs.com", phone: "(+91) 7396100572"
    },
    "2833590": {
      name: "Maddi Manikanta", team: "Automic, SNSG, Kafka & MFT", role: "Cloud & MFT Engineer (Offshore)",
      email: "TCS.MMADDI@ext.vocus.net", secondaryEmail: "maddi.manikanta@tcs.com", phone: "(+91) 9110352364"
    },

    "3283566": {
      name: "Sarat Bandaru", team: "AAPT JIRA", role: "JIRA Tech Lead (Offshore)",
      email: "TCS-Sarat.Bandaru@ext.vocus.net", secondaryEmail: "bandaru.1-external@tcs.com", phone: "(+91) 9121496989"
    },
    "3349234": {
      name: "Geethika Amaresam", team: "AAPT JIRA", role: "JIRA & MFT Associate (Offshore)",
      email: "TCS-G.Amaresam@ext.vocus.net", secondaryEmail: "Geethika.amaresam@tcs.com", phone: "(+91) 9652233670"
    },

    "1851874": {
      name: "Saisree Vangala",
      team: "PIPE User Access Management",
      contactTeams: ["PIPE User Access Management", "PIPE IT Service Desk"],
      role: "UAM & ITSD Tech Lead (Offshore)",
      email: "TCS-Saisree.Vangala@ext.vocus.net",
      secondaryEmail: "saisree.v@tcs.com",
      phone: "(+91) 7731863117"
    },
    "2034385": {
      name: "Neelima Buddha", team: "PIPE User Access Management", role: "UAM Associate (Offshore)",
      email: "TCS-Neelima.Buddha@ext.vocus.net", secondaryEmail: "buddha.neelima@tcs.com", phone: "(+91) 9640892160"
    },
    "2857371": {
      name: "P Tharun Srinivas Reddy", team: "PIPE User Access Management", role: "UAM Associate (Offshore)",
      email: "TCS-Tharun.Reddy@ext.vocus.net", secondaryEmail: "tharunsrinivasreddy.p@tcs.com", phone: "(+91) 9160009106"
    },
    "2857182": {
      name: "Batthula Dathu Sai", team: "PIPE User Access Management", role: "UAM Associate (Offshore)",
      email: "TCS-Batthula.Sai@ext.vocus.net", secondaryEmail: "dathu.batthula@tcs.com", phone: "(+91) 6300852328"
    },

    "2886506": {
      name: "Shaik Shahida Begum", team: "PIPE IT Service Desk", role: "ITSD Associate (Offshore)",
      email: "TCS.SShaik@ext.vocus.net", secondaryEmail: "shaikbegumshahida.begum@tcs.com", phone: "(+91) 8522859779"
    },
    "2314681": {
      name: "Naresh Kaanapuram", team: "PIPE IT Service Desk", role: "ITSD Associate (Offshore)",
      email: "TCS.NKaanaouram@ext.vocus.net", secondaryEmail: "naresh.kaanapuram@tcs.com", phone: "(+91) 7675087941"
    },
    "2319310": {
      name: "Rahamtulla Shaik", team: "PIPE IT Service Desk", role: "ITSD Associate (Offshore)",
      email: "Tcs.rshaik@ext.vocus.net", secondaryEmail: "shaik.rahamtulla@tcs.com", phone: "(+91) 7981276215"
    },
    "2379367": {
      name: "Thirumala Rao Dusanapudi", team: "PIPE IT Service Desk", role: "ITSD Associate (Offshore)",
      email: "TCS.TRao@ext.vocus.net", secondaryEmail: "thirumala.dusanapudi@tcs.com", phone: "(+91) 9052320906"
    },
    "2032806": {
      name: "Sumana Karanam", team: "PIPE IT Service Desk", role: "ITSD Associate (Offshore)",
      email: "TCS-Sumana.Karanam@team.vocus.com.au", secondaryEmail: "sumana.karanam@tcs.com", phone: "(+91) 7995952804"
    },
    "2859786": {
      name: "Venkata Prasad Bathula", team: "PIPE IT Service Desk", role: "ITSD Associate (Offshore)",
      email: "TCS-Venkata.Bathula@ext.vocus.net", secondaryEmail: "venkataprasad.bathula@tcs.com", phone: "(+91) 7661014945"
    },
    "2313784": {
      name: "Snehalatha Valivarthi", team: "PIPE IT Service Desk", role: "ITSD Associate (Offshore)",
      email: "TCS-Sneha.Valivarthi@ext.vocus.net", secondaryEmail: "snehalatha.valivarthi@tcs.com", phone: "(+91) 7780640971"
    },

    "667111": {
      name: "Dharani Undinti", team: "PIPE BI Applications", role: "BI Tech Lead (Offshore)",
      email: "TCS.DUndinti@ext.vocus.net", secondaryEmail: "dharani.undinti@tcs.com", phone: "(+91) 9160537821"
    },
    "2270799": {
      name: "Dhanya Macharla", team: "PIPE BI Applications", role: "BI Analyst (Offshore)",
      email: "TCS.DMacharla@ext.vocus.net", secondaryEmail: "dhanya.macharla@tcs.com", phone: "(+91) 9110367848"
    },
    "2333346": {
      name: "Srija Burra", team: "PIPE BI Applications", role: "BI Analyst (Offshore)",
      email: "TCS.SBurra@ext.vocus.net", secondaryEmail: "srija.burra@tcs.com", phone: "(+91) 8317588737"
    },
    "2169816": {
      name: "Deekshitha Chittampally", team: "PIPE BI Applications", role: "BI Analyst (Offshore)",
      email: "TCS-Deekshitha.C@team.vocus.com.au", secondaryEmail: "deekshitha.chittampally@tcs.com", phone: "(+91) 8897751968"
    },
    "2697793": {
      name: "Ayesha Tanseera", team: "PIPE BI Applications", role: "BI Analyst (Offshore)",
      email: "Tcs.atanseera@ext.vocus.net", secondaryEmail: "tanseeraa.ayesha@tcs.com", phone: "(+91) 7871102065"
    },
    "2698495": {
      name: "Madhumitha D", team: "PIPE BI Applications", role: "BI Analyst (Offshore)",
      email: "TCS.MMadhumithad@ext.vocus.net", secondaryEmail: "madhumitha.d5@tcs.com", phone: "(+91) 8778022975"
    },
    "2446175": {
      name: "Sangeetha Subramaniyam", team: "PIPE BI Applications", role: "BI Analyst (Offshore)",
      email: "Tcs.ssubramaniyam@ext.vocus.net", secondaryEmail: "sangeetha.subramaniyam3@tcs.com", phone: "(+91) 8270928849"
    },
    "382579": {
      name: "Sathish Bodakunta", team: "PIPE BI Applications", role: "BI Analyst (Offshore)",
      email: "TCS-S.Bodakunta@ext.vocus.net", secondaryEmail: "sathish.bodakunta@tcs.com", phone: "(+91) 8142190002"
    },

    "2580641": {
      name: "Chanagala Sandeep Kumar", team: "PIPE Salesforce", role: "Salesforce Tech Lead (Offshore)",
      email: "TCS-S.Chanagala@ext.vocus.net", secondaryEmail: "sandeepkumar.chanagala@tcs.com", phone: "(+91) 9299552336"
    },
    "1970863": {
      name: "Ramya N", team: "PIPE Salesforce", role: "Salesforce Associate (Offshore)",
      email: "TCS.RRamya@ext.vocus.net", secondaryEmail: "n.ramya12@tcs.com", phone: "(+91) 7639184310"
    },
    "2201383": {
      name: "Sachin Yadav", team: "PIPE Salesforce", role: "Salesforce Associate (Offshore)",
      email: "TCS.SYadav@ext.vocus.net", secondaryEmail: "y.sachin2@tcs.com", phone: "(+91) 9302095534"
    },
    "1858161": {
      name: "Snehal Pimpale", team: "PIPE Salesforce", role: "Salesforce Associate (Offshore)",
      email: "Tcs.spimpale@ext.vocus.net", secondaryEmail: "snehal.spimpale@tcs.com", phone: "(+91) 7020637375"
    },
    "2332980": {
      name: "Keerthi Engem", team: "PIPE Salesforce", role: "Salesforce Associate (Offshore)",
      email: "TCS.KEngem@ext.vocus.net", secondaryEmail: "keerthi.engem@tcs.com", phone: "(+91) 9398592407"
    },

    "2128859": {
      name: "Manikandan R", team: "FSU Vision Systems", role: "FSU Tech Lead (Offshore)",
      email: "TCS.MRavichandran@ext.vocus.net", secondaryEmail: "manikandan.mani3@tcs.com", phone: "(+91) 8778691307"
    },
    "591193": {
      name: "Sai Sindhura Chintala", team: "FSU Vision Systems", role: "FSU Tech Lead (Onshore)",
      email: "TCS.CSaisindhura@ext.vocus.net", secondaryEmail: "saisindhura.chintala@tcs.com", phone: "(+61) 416715336"
    },
    "2808711": {
      name: "Harish Mashnaji Surnare", team: "FSU Vision Systems", role: "FSU Associate (Offshore)",
      email: "TCS.HSurnare@ext.vocus.net", secondaryEmail: "harish.surnare@tcs.com", phone: "(+91) 9398809365"
    },

    "2072761": {
      name: "Shobana Ramkumar", team: "Testing", role: "Testing Services (Onshore)",
      email: "Tcs-shobana.ramkumar@ext.vocus.net", secondaryEmail: "shobana.ramkumar@tcs.com", phone: "(+61) 468355998"
    },
    "2027028": {
      name: "Shanmuga A", team: "Testing", role: "Testing Services (Offshore)",
      email: "TCS-Shanmuga.Velan@ext.vocus.net", secondaryEmail: "a.shanmuga@tcs.com", phone: "(+91) 9884685422"
    },
    "2470792": {
      name: "Mayank Ghosh", team: "TechBA", role: "Technical Business Analyst",
      email: "Tcs-Mayank.Ghosh@ext.vocus.net", secondaryEmail: "mayank.ghosh@tcs.com", phone: ""
    }
  },

  months: {
    "2026-11": `
2813615 | Jimil Modi | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | A | N | WO | WO | A | A | A | M | M | WO | WO | A | A | A | N | N | WO | WO | A | A | A | N | N | WO | WO | A | A | A | N | N
2908540 | Kiran Kandhiktla | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | M | M | WO | M | WO | WO | M | N | N | N | N | WO | WO | M | M | M | M | M | WO | WO | M | M | M | M | M | WO | WO | M | M | M
2730598 | Vandana Chunchu | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | WO | A | A | A | A | WO | WO | A | A | A | A | A | WO | WO | A | A | A | A | UL | WO | WO | A | A | A | A | A | WO | WO | A | A
2158450 | Dhivya B S | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | WO | M | M | M | M | M | WO | WO | L | M | M | M | M | M | WO | WO | M | M | M | M | N | WO | WO | CO | M | M | M | WO | WO | M
3252125 | Raj Mehta | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | N | WO | N | N | N | N | N | WO | WO | WO | L | N | N | N | WO | WO | N | N | N | N | CO | WO | WO | N | N | N | N | N | WO | N
1739037 | Sourabh Chauhan | CSOC Tech Lead (Offshore) | PIPE & Vocus IT CSOC Ops | WO | AD | AD | N | N | N | WO | WO | AD | AD | AD | N | N | WO | WO | AD | N | N | N | N | WO | WO | AD | AD | N | N | N | WO | WO | AD
1429879 | Rohit Meti | AWS Tech Lead (Onshore) | Automic, SNSG, Kafka & MFT | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS
2786741 | Naveen Sivakumar | Cloud Engineer (Offshore) | Automic, SNSG, Kafka & MFT | WO | MS | MS | MS | MS | L | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | MS | GS | GS | WO | WO | MS | MS | MS | MS | MS | WO | WO | GS
2325924 | Kowshika Kesavan | Cloud Engineer (Offshore) | Automic, SNSG, Kafka & MFT | WO | L | L | GS | GS | MS | OC | OC | MS | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | GS | WO | WO | MS
2833590 | Maddi Manikanta | Cloud & MFT Engineer (Offshore) | Automic, SNSG, Kafka & MFT | OC | MS | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | GS | OC | OC | GS | GS | GS | MS | MS | OC | OC | MS | MS | MS | MS | MS | OC | OC | MS
1851874 | Saisree Vangala | UAM & ITSD Tech Lead (Offshore) | PIPE User Access Management | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | MS
2034385 | Neelima Buddha | UAM Associate (Offshore) | PIPE User Access Management | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | GS
2857371 | P Tharun Srinivas Reddy | UAM Associate (Offshore) | PIPE User Access Management | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | GS
2857182 | Batthula Dathu Sai | UAM Associate (Offshore) | PIPE User Access Management | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | MS
2886506 | Shaik Shahida Begum | ITSD Associate (Offshore) | PIPE IT Service Desk | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | GS
2314681 | Naresh Kaanapuram | ITSD Associate (Offshore) | PIPE IT Service Desk | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | MS
2319310 | Rahamtulla Shaik | ITSD Associate (Offshore) | PIPE IT Service Desk | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | MS
2379367 | Thirumala Rao Dusanapudi | ITSD Associate (Offshore) | PIPE IT Service Desk | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | GS
2032806 | Sumana Karanam | ITSD Associate (Offshore) | PIPE IT Service Desk | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | GS
2859786 | Venkata Prasad Bathula | ITSD Associate (Offshore) | PIPE IT Service Desk | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | GS
2313784 | Snehalatha Valivarthi | ITSD Associate (Offshore) | PIPE IT Service Desk | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | - | GS
1858161 | Snehal Pimpale | Salesforce Associate (Offshore) | PIPE Salesforce | WO | GS | GS | GS | GS | GS | WO | WO | L | L | GS | GS | GS | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS
2201383 | Sachin Yadav | Salesforce Associate (Offshore) | PIPE Salesforce | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | GS | WO | WO | MS | GS | GS | GS | GS | WO | WO | GS
2580641 | Chanagala Sandeep Kumar | Salesforce Tech Lead (Offshore) | PIPE Salesforce | OC | GS | GS | GS | GS | GS | OC | OC | GS | GS | GS | GS | GS | OC | OC | MS | MS | MS | MS | MS | OC | OC | - | - | - | - | - | OC | OC | MS
1970863 | Ramya N | Salesforce Associate (Offshore) | PIPE Salesforce | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | GS | WO | WO | MS | GS | GS | GS | GS | WO | WO | GS
2332980 | Keerthi Engem | Salesforce Associate (Offshore) | PIPE Salesforce | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS
    `,

    "2026-12": `
2813615 | Jimil Modi | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | WO | WO | M | M | M | M | M | WO | M | L | L | L | M | M | WO | WO | M | M | M | M | WO | WO | M | M | M | M | M | WO | M | M | M
2908540 | Kiran Kandhiktla | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | CO | CO | L | L | WO | WO | L | M | M | M | M | M | WO | WO | M | M | M | M | WO | WO | M | M | N | N | N | WO | WO | M | N | N | N
2730598 | Vandana Chunchu | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | A | A | A | A | A | WO | WO | WO | A | A | A | A | A | WO | A | A | A | A | A | WO | WO | A | A | A | A | A | A | WO | WO | A | A
2158450 | Dhivya B S | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | M | M | WO | N | N | A | A | A | N | WO | N | N | WO | A | L | WO | N | N | N | A | A | WO | M | M | WO | L | WO | A | A | N | WO
3252125 | Raj Mehta | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | N | N | N | WO | WO | N | N | N | N | N | WO | WO | N | N | N | N | N | WO | WO | N | N | N | N | WO | N | N | N | N | N | WO | M
1739037 | Sourabh Chauhan | CSOC Tech Lead (Offshore) | PIPE & Vocus IT CSOC Ops | AD | N | N | N | WO | WO | AD | AD | N | N | N | WO | WO | AD | AD | N | N | N | WO | WO | AD | AD | N | N | N | WO | WO | AD | AD | N | N
2858348 | Surya Kiran Gorapalli | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD
3227749 | Yandapalli Jaya Sri Lakshmi Meghana | SOC Analyst (Offshore) | PIPE & Vocus IT CSOC Ops | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD
1429879 | Rohit Meti | AWS Tech Lead (Onshore) | Automic, SNSG, Kafka & MFT | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | WO | WO | GS | GS | GS | WO | WO | WO | WO | GS | GS | PH | WO | WO | PH | GS | GS | GS
2786741 | Naveen Sivakumar | Cloud Engineer (Offshore) | Automic, SNSG, Kafka & MFT | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | GS | WO | WO | MS | MS | MS | MS | MS | OC | OC | GS | GS | GS | GS | PH | WO | WO | PH | GS | MS | MS
2325924 | Kowshika Kesavan | Cloud Engineer (Offshore) | Automic, SNSG, Kafka & MFT | GS | L | GS | MS | OC | OC | MS | MS | MS | MS | MS | WO | WO | GS | MS | MS | MS | MS | WO | WO | L | GS | GS | GS | PH | WO | WO | PH | MS | MS | GS
2269219 | Gowri Yadlapalli | Cloud Engineer (Offshore) | Automic, SNSG, Kafka & MFT | GS | L | GS | GS | WO | WO | GS | MS | MS | MS | MS | WO | WO | MS | GS | GS | GS | GS | WO | WO | MS | MS | MS | MS | PH | OC | OC | PH | MS | GS | MS
2833590 | Maddi Manikanta | Cloud & MFT Engineer (Offshore) | Automic, SNSG, Kafka & MFT | MS | MS | MS | GS | WO | WO | MS | GS | GS | GS | GS | OC | OC | GS | GS | GS | GS | GS | WO | WO | MS | MS | MS | MS | PH | WO | WO | L | GS | GS | GS
3283566 | Sarat Bandaru | JIRA Tech Lead (Offshore) | AAPT JIRA | GS | GS | GS | GS | GS | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | MS | MS | MS | WO | WO | MS | MS | MS | MS | PH | MS | MS | PH | MS | MS | MS
3349234 | Geethika Amaresam | JIRA & MFT Associate (Offshore) | AAPT JIRA | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | GS | GS | GS | WO | WO | GS | GS | GS | GS | PH | GS | GS | PH | GS | GS | L
1851874 | Saisree Vangala | UAM & ITSD Tech Lead (Offshore) | PIPE User Access Management | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | PH | WO | WO | PH | GS | GS | MS
2034385 | Neelima Buddha | UAM Associate (Offshore) | PIPE User Access Management | L | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | MS | MS | MS | MS | PH | WO | WO | PH | MS | MS | GS
2857371 | P Tharun Srinivas Reddy | UAM Associate (Offshore) | PIPE User Access Management | GS | GS | GS | GS | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | PH | WO | WO | PH | GS | GS | GS
2857182 | Batthula Dathu Sai | UAM Associate (Offshore) | PIPE User Access Management | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | MS | MS | MS | MS | PH | WO | WO | PH | MS | MS | MS
1103052 | Avadhut Potadar | Command Center Lead (Offshore) | PIPE User Access Management | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | PH | WO | WO | PH | AD | AD | AD
2886506 | Shaik Shahida Begum | ITSD Associate (Offshore) | PIPE IT Service Desk | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | L | L | GS | GS | GS | WO | WO | GS | GS | GS | GS | PH | WO | WO | PH | GS | GS | GS
2314681 | Naresh Kaanapuram | ITSD Associate (Offshore) | PIPE IT Service Desk | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | PH | WO | WO | PH | GS | GS | GS
2319310 | Rahamtulla Shaik | ITSD Associate (Offshore) | PIPE IT Service Desk | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | PH | WO | WO | PH | GS | GS | GS
2379367 | Thirumala Rao Dusanapudi | ITSD Associate (Offshore) | PIPE IT Service Desk | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | L | L | WO | WO | GS | GS | GS | GS | PH | WO | WO | PH | GS | GS | GS
2032806 | Sumana Karanam | ITSD Associate (Offshore) | PIPE IT Service Desk | GS | GS | GS | GS | WO | WO | GS | GS | GS | L | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | MS | MS | MS | MS | PH | WO | WO | PH | MS | MS | MS
2859786 | Venkata Prasad Bathula | ITSD Associate (Offshore) | PIPE IT Service Desk | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | L | WO | WO | GS | GS | GS | GS | GS | WO | WO | MS | MS | MS | MS | PH | WO | WO | PH | MS | MS | MS
2313784 | Snehalatha Valivarthi | ITSD Associate (Offshore) | PIPE IT Service Desk | GS | GS | GS | GS | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | GS | GS | GS | GS | PH | WO | WO | PH | GS | GS | GS
1103052 | Avadhut Potadar | Command Center Lead (Offshore) | PIPE IT Service Desk | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | AD | AD | AD | PH | WO | WO | PH | AD | AD | AD
2270799 | Dhanya Macharla | BI Analyst (Offshore) | PIPE BI Applications | WO | N | N | N | N | WO | WO | WO | N | N | N | N | N | WO | WO | N | A | A | A | A | WO | WO | N | L | A | A | A | N | WO | M | M
2333346 | Srija Burra | BI Analyst (Offshore) | PIPE BI Applications | M | A | N | N | WO | N | N | A | A | A | N | WO | WO | M | M | M | M | M | WO | WO | L | L | L | L | L | WO | WO | WO | N | N | N
2169816 | Deekshitha Chittampally | BI Analyst (Offshore) | PIPE BI Applications | A | M | A | WO | WO | L | A | M | M | L | WO | WO | L | A | A | A | A | WO | WO | L | N | N | N | N | WO | WO | N | N | N | N | N
2697793 | Ayesha Tanseera | BI Analyst (Offshore) | PIPE BI Applications | N | N | WO | WO | N | N | N | N | N | WO | WO | N | N | N | N | N | WO | WO | M | M | M | A | A | WO | WO | N | A | A | A | A | WO
2698495 | Madhumitha D | BI Analyst (Offshore) | PIPE BI Applications | WO | WO | A | M | M | M | M | WO | WO | M | M | M | M | M | WO | WO | N | N | N | N | N | WO | WO | A | L | L | L | M | WO | WO | A
2446175 | Sangeetha Subramaniyam | BI Analyst (Offshore) | PIPE BI Applications | N | WO | WO | L | A | A | L | N | WO | WO | A | A | A | N | N | WO | WO | N | N | N | A | N | WO | WO | N | M | M | M | M | WO | WO
667111 | Dharani Undinti | BI Tech Lead (Offshore) | PIPE BI Applications | AD | AD | AD | AD | WO | WO | AD | AD | AD | N | AD | WO | WO | AD | AD | AD | N | AD | WO | WO | AD | AD | AD | AD | AD | WO | WO | AD | CO | AD | AD
382579 | Sathish Bodakunta | BI Analyst (Offshore) | PIPE BI Applications | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS
1858161 | Snehal Pimpale | Salesforce Associate (Offshore) | PIPE Salesforce | MS | MS | MS | L | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS | GS | GS | GS | GS | WO | WO | MS | GS | GS | GS | PH | WO | WO | L | GS | GS | MS
2201383 | Sachin Yadav | Salesforce Associate (Offshore) | PIPE Salesforce | MS | MS | MS | MS | WO | WO | MS | MS | MS | MS | MS | WO | WO | MS | MS | GS | GS | GS | WO | WO | MS | GS | GS | GS | PH | WO | WO | GS | GS | GS | GS
2580641 | Chanagala Sandeep Kumar | Salesforce Tech Lead (Offshore) | PIPE Salesforce | GS | GS | GS | GS | OC | OC | MS | MS | GS | GS | GS | OC | OC | MS | MS | GS | GS | GS | OC | OC | MS | MS | MS | MS | PH | OC | OC | MS | MS | MS | GS
1970863 | Ramya N | Salesforce Associate (Offshore) | PIPE Salesforce | GS | GS | GS | GS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | MS | MS | MS | MS | WO | WO | MS | MS | MS | L | PH | WO | WO | MS | MS | MS | L
2332980 | Keerthi Engem | Salesforce Associate (Offshore) | PIPE Salesforce | GS | GS | GS | MS | WO | WO | GS | GS | GS | GS | GS | WO | WO | GS | GS | MS | MS | MS | WO | WO | MS | MS | MS | MS | PH | WO | WO | MS | MS | MS | L
2128859 | Manikandan R | FSU Tech Lead (Offshore) | FSU Vision Systems | MS1 | MS1 | MS1 | MS1 | OC | WO | MS2 | MS2 | MS2 | MS2 | MS2 | WO | OC | MS1 | MS1 | MS1 | MS1 | MS1 | OC | WO | MS2 | MS2 | MS2 | MS2 | MS2 | WO | OC | MS1 | MS1 | MS1 | MS1
591193 | Sai Sindhura Chintala | FSU Tech Lead (Onshore) | FSU Vision Systems | MS1 | MS1 | MS1 | MS1 | OC | OC | MS1 | MS1 | MS1 | MS1 | MS1 | OC | OC | MS1 | MS1 | MS1 | MS1 | MS1 | OC | OC | MS1 | MS1 | MS1 | MS1 | MS1 | OC | OC | MS1 | MS1 | MS1 | MS1
2808711 | Harish Mashnaji Surnare | FSU Associate (Offshore) | FSU Vision Systems | MS2 | MS2 | MS2 | MS2 | WO | OC | MS1 | MS1 | MS1 | MS1 | MS1 | OC | WO | MS2 | MS2 | MS2 | MS2 | MS2 | WO | OC | MS1 | MS1 | MS1 | MS1 | MS1 | OC | WO | MS2 | MS2 | MS2 | MS2
    `
  }
};