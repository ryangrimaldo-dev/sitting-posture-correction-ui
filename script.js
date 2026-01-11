document.addEventListener('DOMContentLoaded', () => {
    // --- Initialization ---
    updateDate();
    startSessionTimer();
    
    // --- DOM Elements ---
    const neckAngleEl = document.getElementById('neck-angle');
    const backAngleEl = document.getElementById('back-angle');
    const statusBadge = document.getElementById('posture-status-badge');
    const feedbackMsg = document.getElementById('feedback-message');
    const feedbackIcon = document.getElementById('feedback-icon');
    const simulateBtn = document.getElementById('simulate-btn');
    const settingsForm = document.getElementById('settings-form');
    const saveNotification = document.getElementById('save-notification');
    const audioToggle = document.getElementById('audio-toggle');
    const cameraFeed = document.getElementById('camera-feed');

    // --- State Management ---
    const POSTURE_STATES = [
        {
            status: 'Good Posture',
            class: 'status-good',
            neckRange: [0, 15],
            backRange: [90, 100],
            message: 'Perfect posture! Keep it up.',
            icon: '✓',
            color: 'var(--status-good)'
        },
        {
            status: 'Warning: Slouching',
            class: 'status-warning',
            neckRange: [15, 25],
            backRange: [100, 110],
            message: 'You are starting to slouch. Straighten up.',
            icon: '⚠',
            color: 'var(--status-warning)'
        },
        {
            status: 'Poor Posture',
            class: 'status-poor',
            neckRange: [25, 45],
            backRange: [110, 130],
            message: 'Bad posture detected! Sit upright immediately.',
            icon: '✕',
            color: 'var(--status-poor)'
        }
    ];

    let currentStateIndex = 0; // Start with Good

    // --- Functions ---

    function updateDate() {
        const dateEl = document.getElementById('current-date');
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateEl.textContent = new Date().toLocaleDateString('en-US', options);
    }

    function startSessionTimer() {
        const timerEl = document.getElementById('session-timer');
        let totalSeconds = 0;

        setInterval(() => {
            totalSeconds++;
            const hours = Math.floor(totalSeconds / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);
            const seconds = totalSeconds % 60;

            timerEl.textContent = 
                `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }, 1000);
    }

    function getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    function updatePostureUI(stateObj) {
        // Generate random angles within the state's range
        const neckVal = getRandomInt(stateObj.neckRange[0], stateObj.neckRange[1]);
        const backVal = getRandomInt(stateObj.backRange[0], stateObj.backRange[1]);

        // Update Text & Values
        neckAngleEl.textContent = `${neckVal}°`;
        backAngleEl.textContent = `${backVal}°`;
        statusBadge.textContent = stateObj.status;
        feedbackMsg.textContent = stateObj.message;
        feedbackIcon.textContent = stateObj.icon;

        // Update Classes
        statusBadge.className = `status-badge ${stateObj.class}`;
        feedbackIcon.style.color = stateObj.color;
        
        // Update Camera Border/Glow for visual feedback
        cameraFeed.style.boxShadow = `0 0 20px ${stateObj.color}`;
        
        // Simulate Audio Feedback if enabled (Console log only as per requirements)
        if (audioToggle.checked && stateObj.status !== 'Good Posture') {
            console.log(`Audio Alert: ${stateObj.message}`);
        }
    }

    function simulatePostureChange() {
        // Cycle to next state (or random)
        // Let's cycle: Good -> Warning -> Poor -> Good
        currentStateIndex = (currentStateIndex + 1) % POSTURE_STATES.length;
        const newState = POSTURE_STATES[currentStateIndex];
        
        // Add a small loading/transition effect
        simulateBtn.disabled = true;
        simulateBtn.textContent = "Analyzing...";
        
        setTimeout(() => {
            updatePostureUI(newState);
            simulateBtn.disabled = false;
            simulateBtn.textContent = "Simulate Posture Change";
        }, 500);
    }

    // --- Event Listeners ---

    simulateBtn.addEventListener('click', simulatePostureChange);

    settingsForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Mock saving
        const height = document.getElementById('user-height').value;
        const chair = document.getElementById('chair-height').value;
        const desk = document.getElementById('desk-height').value;

        if(height && chair && desk) {
            // Show notification
            saveNotification.classList.remove('hidden');
            
            // Hide after 3 seconds
            setTimeout(() => {
                saveNotification.classList.add('hidden');
            }, 3000);
            
            console.log("Settings Saved:", { height, chair, desk });
        }
    });

    // Initialize with first state
    updatePostureUI(POSTURE_STATES[0]);
});
