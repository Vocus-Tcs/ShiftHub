<div align="center">
  <img src="tcs-vocus-logo.png" alt="TCS & Vocus Emblem" width="76" />
  <h1>Vocus ShiftHub</h1>
  <p><strong>Workforce Operations, Live Shift Coverage &amp; Escalation Portal</strong></p>

  <p>
    <a href="https://surya-0023.github.io/ShiftHub/"><strong>&#128640; Open Live Portal</strong></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Portal-Read--Only-001871?style=flat-square" alt="Read-Only Portal" />
    <img src="https://img.shields.io/badge/Timezones-IST%20%26%20AEDT-1d4ed8?style=flat-square" alt="Dual Timezone" />
    <img src="https://img.shields.io/badge/Teams-8%20Operational%20Units-0369a1?style=flat-square" alt="8 Teams" />
    <img src="https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20Vanilla%20JS-475569?style=flat-square" alt="Tech Stack" />
  </p>
</div>

---

## Overview

**ShiftHub** is a centralized, read-only workforce operations portal providing real-time visibility into scheduled shift coverage, upcoming handovers, staff directories, and L1–L3 escalation paths across all operational teams aligned across **India (IST)** and **Australia (AEDT/AEST)**.

## Key Capabilities

| Module | Highlights |
| :--- | :--- |
| **Shift Overview** | Live dual clocks (IST &amp; Sydney), active headcount KPIs, overnight midnight-crossover detection, team coverage bars, and 24-hour handover preview. |
| **Monthly Roster** | Sticky calendar matrix with weekend/today highlights, combined filters (Team + Live Duty + Shift Cycle + Search), and one-click **filtered CSV export**. |
| **Project Teams** | Interactive cards for all 8 operational units (**AAPT JIRA, AWS, BI, CSOC, FSU, ITSD, Salesforce, UAM**) with group distribution emails and live duty status. |
| **Team Contacts** | Searchable staff directory with Vocus &amp; TCS email addresses, phone numbers, and pinned delivery leadership. |
| **Escalation &amp; Key Contacts** | Tiered **L1–L3 Escalation Matrix** and **Engagement Hierarchy** covering Delivery Leadership, HR, PMO, T&amp;D, Security, and BCM leads. |
| **Shift Guide** | Standard shift code reference with synchronized IST and Australian operational windows, plus persistent **Light / Dark mode**. |

## Repository Structure

```text
ShiftHub/
├── index.html          # Application shell & workspace views
├── styles.css          # Corporate navy/pastel design tokens & dark mode
├── roster-data.js      # Master shift definitions, contacts, escalation matrix & monthly schedules
├── app.js              # Real-time IST/AEDT snapshot engine, filters & CSV exporter
└── tcs-vocus-logo.png  # Header & browser emblem
```

## Roster &amp; Directory Updates

This portal is strictly **read-only**. For monthly schedule updates or contact detail corrections, please reach out to the Portal Admin: **Surya Kiran Gorapalli** (`suryakiran.gorapalli@tcs.com`).
