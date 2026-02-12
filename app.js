// --- Mock Data ---

const patients = [
    {
        id: 'p1',
        name: 'Sarah Jenkins',
        age: 28,
        lastVisit: '2023-09-12',
        condition: 'Migraine',
        avatar: 'SJ',
        initials: 'SJ'
    },
    {
        id: 'p2',
        name: 'Michael Chen',
        age: 45,
        lastVisit: '2023-10-01',
        condition: 'Hypertension',
        avatar: 'MC',
        initials: 'MC'
    },
    {
        id: 'p3',
        name: 'Emma Wilson',
        age: 32,
        lastVisit: '2023-10-15',
        condition: 'Routine Checkup',
        avatar: 'EW',
        initials: 'EW'
    },
    {
        id: 'p4',
        name: 'James Rodriguez',
        age: 50,
        lastVisit: '2023-08-20',
        condition: 'Diabetes Type 2',
        avatar: 'JR',
        initials: 'JR'
    },
    {
        id: 'p5',
        name: 'John Doe',
        age: 38,
        lastVisit: '2023-06-15',
        condition: 'Flu',
        avatar: 'JD',
        initials: 'JD'
    }
];

const appointments = [
    {
        id: 'a1',
        token: 1,
        patientId: 'p1',
        patientName: 'Sarah Jenkins',
        time: '09:00',
        status: 'completed',
        type: 'Consultation'
    },
    {
        id: 'a2',
        token: 2,
        patientId: 'p2',
        patientName: 'Michael Chen',
        time: '09:15',
        status: 'completed',
        type: 'Follow-up'
    },
    {
        id: 'a3',
        token: 3,
        patientId: 'p3',
        patientName: 'Emma Wilson', // Active
        time: '09:30',
        status: 'serving',
        type: 'Checkup'
    },
    {
        id: 'a4',
        token: 4,
        patientId: 'p4',
        patientName: 'James Rodriguez',
        time: '09:45',
        status: 'waiting',
        type: 'Consultation'
    },
    {
        id: 'a5',
        token: 5,
        patientId: 'p5', // Logged in patient
        patientName: 'John Doe',
        time: '10:00',
        status: 'pending',
        type: 'Lab Review'
    },
    {
        id: 'a6',
        token: 6,
        patientId: 'p1',
        patientName: 'Alice Springs',
        time: '10:15',
        status: 'pending',
        type: 'New Patient'
    }
];

// --- State Management ---
const state = {
    role: 'doctor', // 'doctor' | 'patient'
    currentToken: 3, // Initial state based on mock data (Token 3 is serving)
    totalTokens: 6,
    appointments: [...appointments],
    patients: [...patients],
    userPatientId: 'p5' // The logged-in patient (John Doe)
};

// --- DOM Elements ---
const dom = {
    app: document.getElementById('app'),
    queueList: document.getElementById('queue-list-container'),
    queueCount: document.getElementById('queue-count'),
    nextPatientBtn: document.getElementById('next-patient-btn'),
    patientList: document.getElementById('patient-list-container'),
    patientViewToken: document.getElementById('patient-view-current-token'),
    patientBigToken: document.querySelector('.appointment-card .font-mono'),
    roleBtns: document.querySelectorAll('.role-btn'),
    doctorSection: document.getElementById('doctor-dashboard'),
    patientSection: document.getElementById('patient-dashboard'),
    modalOverlay: document.querySelector('.modal-overlay'),
    closeModalLimit: document.querySelectorAll('.close-modal, .close-modal-btn'),
    navAvatar: document.querySelector('.user-avatar'),
};

// --- Render Logic ---

function init() {
    renderQueue();
    renderPatientList();
    updatePatientDashboard();
    setupEventListeners();

    // Initial check for button state
    updateNextButtonState();
}

function renderQueue() {
    if (!dom.queueList) return;
    dom.queueList.innerHTML = '';

    const sortedAppointments = [...state.appointments].sort((a, b) => a.token - b.token);

    sortedAppointments.forEach(apt => {
        const isServing = apt.status === 'serving';
        const isCompleted = apt.status === 'completed';

        const div = document.createElement('div');
        div.className = `queue-item ${apt.status}`;
        div.id = `apt-${apt.token}`;

        // Status Badge Logic
        let statusLabel = apt.status;
        let statusClass = apt.status;
        if (apt.status === 'serving') {
            statusLabel = 'Serving Now';
        }

        div.innerHTML = `
      <div class="token-number">${apt.token}</div>
      <div class="patient-info">
        <div class="font-bold flex-center" style="justify-content: flex-start;">
            ${isServing ? '<div class="serving-dot"></div>' : ''}
            ${apt.patientName}
        </div>
        <div class="text-sm text-muted">${apt.type}</div>
      </div>
      <div class="time-slot text-sm font-mono text-muted mobile-hide">
        ${apt.time}
      </div>
      <div class="status-badge ${statusClass}">
        ${statusLabel}
      </div>
    `;

        dom.queueList.appendChild(div);
    });

    if (dom.queueCount) dom.queueCount.textContent = state.totalTokens;
}

function renderPatientList() {
    if (!dom.patientList) return;
    dom.patientList.innerHTML = '';

    state.patients.forEach(p => {
        const div = document.createElement('div');
        div.className = 'queue-item'; // Reusing queue item style for simplicity
        div.style.gridTemplateColumns = 'auto 1fr auto'; // Override grid

        div.innerHTML = `
       <div class="avatar-circle" style="
          width: 40px; height: 40px; 
          background: var(--color-primary-light); 
          color: var(--color-primary); 
          border-radius: 50%; 
          display: flex; align-items: center; justify-content: center;
          font-weight: 700; font-size: 0.9rem;">
          ${p.avatar}
       </div>
       <div>
         <div class="font-bold">${p.name}</div>
         <div class="text-xs text-muted">Last Visit: ${p.lastVisit} • ${p.condition}</div>
       </div>
       <button class="btn btn-icon edit-prescription-btn" data-id="${p.id}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
       </button>
    `;

        dom.patientList.appendChild(div);
    });

    // Attach event listeners for edit buttons
    document.querySelectorAll('.edit-prescription-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            openModal();
        });
    });
}

function updatePatientDashboard() {
    // Update "Now Serving" in patient view
    if (dom.patientViewToken) dom.patientViewToken.textContent = state.currentToken;

    // Find current user's appointment
    const myApt = state.appointments.find(a => a.patientId === state.userPatientId);
    if (myApt) {
        if (dom.patientBigToken) {
            dom.patientBigToken.textContent = `#${myApt.token}`;
        }

        // Update the badge in the patient card
        const badge = document.querySelector('.appointment-card .badge');
        if (badge) {
            badge.textContent = myApt.status;
            badge.className = `badge status-badge ${myApt.status}`;
        }
    }
}

function updateNextButtonState() {
    if (!dom.nextPatientBtn) return;
    if (state.currentToken >= state.totalTokens) {
        dom.nextPatientBtn.disabled = true;
        dom.nextPatientBtn.textContent = 'Queue Complete';
    } else {
        dom.nextPatientBtn.disabled = false;
        dom.nextPatientBtn.innerHTML = `
            Next Patient 
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
        `;
    }
}

// --- Logic ---

function nextPatient() {
    if (state.currentToken >= state.totalTokens) return;

    // 1. Find appointment with token === currentToken, set status = 'completed'
    const currentAptIndex = state.appointments.findIndex(a => a.token === state.currentToken);
    if (currentAptIndex !== -1) {
        state.appointments[currentAptIndex].status = 'completed';

        // Manual update for animation
        const row = document.getElementById(`apt-${state.currentToken}`);
        if (row) {
            row.classList.remove('serving');
            row.classList.add('completed');
            // Remove dot
            const dot = row.querySelector('.serving-dot');
            if (dot) dot.remove();
        }
    }

    // 2. Increment currentToken
    state.currentToken++;

    // 3. Find new active appointment, set status = 'serving'
    const nextAptIndex = state.appointments.findIndex(a => a.token === state.currentToken);
    if (nextAptIndex !== -1) {
        state.appointments[nextAptIndex].status = 'serving';

        // Manual update for animation
        const row = document.getElementById(`apt-${state.currentToken}`);
        if (row) {
            row.classList.remove('waiting', 'pending');
            row.classList.add('serving');
        }
    }

    // Re-render to ensure consistency
    // Small delay to allow CSS transition of the "completed" state to start visible
    setTimeout(() => {
        renderQueue();
        updatePatientDashboard();
        updateNextButtonState();

        // Animate the token badge on the new serving row
        const newServingRow = document.getElementById(`apt-${state.currentToken}`);
        if (newServingRow) {
            // Scroll into view if needed
            newServingRow.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            // Flip animation or highlight
            newServingRow.style.transform = 'scale(1.02)';
            setTimeout(() => newServingRow.style.transform = 'scale(1)', 300);
        }
    }, 100);
}

function setupEventListeners() {
    // Next Patient
    if (dom.nextPatientBtn) {
        dom.nextPatientBtn.addEventListener('click', nextPatient);
    }

    // Role Toggles
    const roleToggleContainer = document.querySelector('.role-toggle');
    dom.roleBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const role = e.target.dataset.role;
            state.role = role;

            // Switch UI classes
            document.querySelectorAll('.role-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');

            // Animate slider
            if (role === 'patient') {
                roleToggleContainer?.classList.add('show-patient');
            } else {
                roleToggleContainer?.classList.remove('show-patient');
            }

            if (role === 'doctor') {
                dom.doctorSection.style.display = 'grid'; // matches CSS grid
                dom.patientSection.style.display = 'none';
                dom.navAvatar.textContent = 'DR';
                dom.doctorSection.classList.add('animate-fade-in');
            } else {
                dom.doctorSection.style.display = 'none';
                dom.patientSection.style.display = 'grid'; // matches CSS grid
                dom.navAvatar.textContent = 'JD';
                dom.patientSection.classList.add('animate-fade-in');
            }
        });
    });

    // Close Modals
    dom.closeModalLimit.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const overlay = e.target.closest('.modal-overlay');
            if (overlay) overlay.classList.remove('open');
        });
    });

    // Close on overlay click
    if (dom.modalOverlay) {
        dom.modalOverlay.addEventListener('click', (e) => {
            if (e.target === dom.modalOverlay) {
                dom.modalOverlay.classList.remove('open');
            }
        });
    }
}

function openModal() {
    if (dom.modalOverlay) dom.modalOverlay.classList.add('open');
}

// Global scope for debugging if needed
window.state = state;

// Run
document.addEventListener('DOMContentLoaded', init);
