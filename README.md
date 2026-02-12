# 🏥 MediQueue — Hospital Management System

> **A modern, production-grade vanilla web application for managing hospital patient queues.**

![Status](https://img.shields.io/badge/Status-Production%20Ready-success)
![Tech](https://img.shields.io/badge/Tech-HTML%20%7C%20CSS%20%7C%20JS-blue)
![License](https://img.shields.io/badge/License-MIT-lightgrey)

---

## 📖 **Interactive Tour**

Welcome to MediQueue! This application handles real-time queue management with a dual-role interface. Follow this guide to explore the features:

### 👨‍⚕️ **1. The Doctor Experience**
*   **Dashboard Overview**: Upon opening `index.html`, you are greeted as **Dr. John Doe**.
*   **Manage the Queue**:
    *   Locate the **"Next Patient"** button (top right of the Queue Card).
    *   **Action**: Click it!
    *   **Observation**: Watch the current patient row fade to "Completed" (gray), and the next patient slide up and highlight in **Teal**. The token number will Pulse.
*   **Patient Interaction**:
    *   Scroll down to **"My Patients"**.
    *   Click the **Edit Icon** (pencil) next to a patient.
    *   This opens the **Prescription Modal** with a glassmorphism overlay.

### 🙋 **2. The Patient Experience**
*   **Switch Roles**:
    *   Find the **Role Toggle** in the top navigation bar.
    *   Click **"Patient"**.
    *   **Observation**: The sliding pill animation smoothly transitions to the right side. The interface instantly morphs to the Patient Dashboard.
*   **Live Updates**:
    *   Check your **"Visual Token Number"** (it's huge, you can't miss it).
    *   Look at **"Now Serving"**.
    *   *Tip: If you advanced the queue as a doctor, this number reflects that change!*

---

## 🛠️ **Technical Architecture**

This project uses **Zero Dependencies**. No frameworks, no build tools, just pure web standards.

### **State Logic (Mermaid Diagram)**

```mermaid
graph TD
    Start([Init App]) --> LoadState{Load Data}
    LoadState --> Render[Render DOM]
    
    subgraph "Doctor Flow"
        Doc[Doctor View] -->|Click Next| UpdateState[Update 'currentToken']
        UpdateState --> Animate[Transition Rows]
        Animate --> ReRender[Update UI]
    end
    
    subgraph "Patient Flow"
        Pat[Patient View] -->|View| CheckToken[Compare User Token vs Current]
        CheckToken --> Display[Show Status/Wait Time]
    end

    Render --> Doc
    Render --> Pat
```

### **File Structure**
<details>
<summary>📂 <strong>Click to expand folder tree</strong></summary>

```text
hospital-web-app/
├── 📄 index.html      # Main entry point (Structure & Modals)
├── 🎨 style.css       # CSS Variables, Animations, Glassmorphism
├── ⚙️ app.js          # Core Logic, State Management, Event Listeners
├── 📄 data.js         # (Reference) Initial mock data source
└── 📝 README.md       # You are here!
```
</details>

---

## 🎨 **Design System Details**

We utilize a strict CSS variable system for consistency.

| Category | Variables | Description |
| :--- | :--- | :--- |
| **Colors** | `--color-primary` (Teal-600) | Used for primary actions and active states. |
| **Surface** | `--color-surface` (White) | clean card backgrounds with soft shadows. |
| **Typography** | `DM Sans` & `Inter` | Professional, legible font pairing. |
| **Effects** | `backdrop-filter: blur()` | Used on Navbar and Modals for modern feel. |

---

## 🚀 **Quick Start**

1.  **Locate the folder**: Go to the directory where you saved these files.
2.  **Launch**: Double-click `index.html`.
3.  **Enjoy**: No server required! It works directly in the browser.

---

*Built with ❤️ by Antigravity*
