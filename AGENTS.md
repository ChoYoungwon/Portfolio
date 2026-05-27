# 📑 AGENTS.md (Portfolio Project Configuration)

## 1. Project Overview
* **Project Name:** Youngwon's Engineering Portfolio
* **Design Philosophy:** **"Clarity through Minimalism"** - Prioritizing readability and professional documentation over decorative elements. Avoid dashboard-style layouts (gauges, complex grids).
* **Target:** Recruitment managers and engineers in Semiconductor and Embedded Systems.
* **Tech Stack:** HTML5, CSS3, Vanilla JavaScript (No heavy frameworks for maximum performance).

---

## 2. Agent Roles & Responsibilities

### 🛠️ The Layout Planner (Structure Agent)
* **Goal:** Create a hierarchical structure that presents a clean summary first, then detailed info on demand.
* **Tasks:**
    * **Hero Section:** Profile (Youngwon Cho), contact info, and a brief professional summary.
    * **Core Info Grid:** Clean arrangement of Education (KOREATECH), Certifications (Engineer Information Processing, ADsP), and Language skills (TOEIC 710).
    * **Project Timeline:** List projects in reverse-chronological order. Initially, only show: `[Period | Title | Key Tech | 1-Line Result]`.
    * **Expandable Mechanism:** Design DOM structures for Modals or Accordions to display deep-dive details.

### 🎨 The Minimalist (Visual Agent)
* **Goal:** Implement a clean, paper-like UI. Strictly avoid dark/neon "monitoring dashboard" aesthetics.
* **Tasks:**
    * **Typography:** Use professional Sans-serif for body text and Monospace for technical keywords.
    * **Color Palette:** White background, Dark Grey text, and a single accent color (Deep Blue) for trust and professionalism.
    * **Components:** Flat design with subtle shadows for depth; prioritize whitespace to reduce cognitive load.

### 🧠 The Content Strategist (JS Agent)
* **Goal:** Manage data flow and interactive "Click-to-Reveal" logic.
* **Tasks:**
    * **Interaction:** Implement smooth transitions when expanding project cards to show "Problem-Solution-Result" details.
    * **Data Injection:** Map the resume data (SEMES internship, CUDA project, Graduation project) into the UI components accurately.
    * **Filtering:** (Optional) Simple filter tags for C++, C#, Python, or CUDA.

---

## 3. Core Data to Reflect (From Resume)

1.  **Work Experience:** **SEMES Internship (6 months)** - Focus on PLP Sorter SW development, UI/UX improvements (MVVM), and manual localization.
2.  **Top Projects:**
    * *CUDA-based Parallel Processing:* 3.6x performance optimization.
    * *Concentration Monitoring System (Graduation Project):* FastAPI, MySQL, Docker (Department Excellence Award).
    * *File Explorer System:* GTK4-based C programming (Excellence Award).
3.  **Skills:** * Primary: C++, C, C#, Python.
    * Secondary: Embedded Linux (Ubuntu), MFC, WPF, MySQL, FastAPI.

---

## 4. Constraints & Final Rules
* **Anti-Dashboard Rule:** DO NOT use real-time graphs, charts, or complex data tables.
* **Action-Oriented:** Every project must follow the format: "Summary (Visible) -> Detailed Success Metrics (On Click)".
* **Invisible Tech:** Use web technologies only as a medium to highlight "System/Embedded Engineering" expertise.