// The TaskManager class encapsulates all the application logic.
class TaskManager {
    constructor() {
        // Properties to store application state
        this.tasks = [];
        this.currentDate = new Date();
        this.currentView = 'day';
        this.settings = {
            theme: 'light',
            language: 'en',
            retentionDays: 30,
            notifications: false
        };
        this.streak = 0;
        this.mentalityLevels = {
            1: 'Beginner',
            5: 'Focused',
            7: 'Strong',
            14: 'Dedicated',
            30: 'Master',
            60: 'Legend',
            90: 'Ultimate Master'
        };
        this.languageTexts = {
            en: {
                homeTitle: "Welcome Back",
                homeSubtitle: "Your tasks for today.",
                dayStreak: "day streak",
                tasksToday: "tasks today",
                mentality: "Mentality Level",
                addTaskPlaceholder: "Add new task...",
                searchPlaceholder: "Search tasks...",
                noTasksTitle: "No tasks yet",
                noTasksMessage: "Add your first task to get started!",
                priority1: "Priority 1 (High)",
                priority2: "Priority 2 (Medium)",
                priority3: "Priority 3 (Low)",
                addTask: "Add Task",
                deleteMessage: "Are you sure you want to delete this task?",
                editTask: "Edit Task",
                settingsTitle: "App Settings",
                themeLabel: "Theme",
                languageLabel: "Language",
                retentionLabel: "Task Retention Period",
                notificationsLabel: "Daily Notifications",
                resetData: "Reset All Data",
                confirmReset: "Confirm Reset",
                resetMessage: "Are you sure you want to reset all data? This will delete all your tasks and settings.",
                cancel: "Cancel",
                delete: "Delete",
                save: "Save",
                add: "Add",
                notificationsEnabled: "Notifications enabled",
                notificationsDisabled: "Notifications disabled",
                allDataReset: "All data has been reset",
                taskAdded: "Task added successfully!",
                taskUpdated: "Task updated successfully!"
            },
        };

        // Initialize the application
        this.init();
    }

    // Main initialization method
    init() {
        this.loadData();
        this.setupEventListeners();
        this.applyTheme(this.settings.theme);
        this.applyLanguage(this.settings.language);
        this.renderTasks();
        this.updateStatsDisplay();
        this.cleanOldTasks();
    }

    // Load data from localStorage
    loadData() {
        try {
            const storedTasks = localStorage.getItem('tasks');
            if (storedTasks) {
                this.tasks = JSON.parse(storedTasks);
            }
            const storedSettings = localStorage.getItem('settings');
            if (storedSettings) {
                this.settings = { ...this.settings,
                    ...JSON.parse(storedSettings)
                };
            }
            const storedStreak = localStorage.getItem('streak');
            if (storedStreak) {
                this.streak = parseInt(storedStreak, 10);
            }
        } catch (e) {
            console.error("Failed to load data from localStorage.", e);
            // Fallback to default state if localStorage is corrupted
            this.tasks = [];
            this.settings = {
                theme: 'light',
                language: 'en',
                retentionDays: 30,
                notifications: false
            };
            this.streak = 0;
        }
    }

    // Save tasks and streak to localStorage
    saveData() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
        localStorage.setItem('streak', this.streak);
        this.updateStatsDisplay();
    }

    // Save settings to localStorage
    saveSettings() {
        localStorage.setItem('settings', JSON.stringify(this.settings));
    }

    // Render tasks based on the current view
    renderTasks() {
        const taskList = document.getElementById('taskList');
        if (!taskList) return;

        taskList.innerHTML = '';
        const searchInput = document.getElementById('searchInput');
        const searchTerm = searchInput ? searchInput.value.toLowerCase() : '';
        const today = new Date().toDateString();

        let filteredTasks = this.tasks.filter(task => {
            const taskDate = new Date(task.timestamp).toDateString();
            const taskText = task.text.toLowerCase();

            let isVisible = false;

            if (this.currentView === 'day') {
                isVisible = taskDate === this.currentDate.toDateString();
            } else if (this.currentView === 'week') {
                const startOfWeek = this.getStartOfWeek(this.currentDate).getTime();
                const endOfWeek = this.getEndOfWeek(this.currentDate).getTime();
                const taskTime = new Date(task.timestamp).getTime();
                isVisible = taskTime >= startOfWeek && taskTime <= endOfWeek;
            } else if (this.currentView === 'month') {
                const taskMonth = new Date(task.timestamp).getMonth();
                const taskYear = new Date(task.timestamp).getFullYear();
                isVisible = taskMonth === this.currentDate.getMonth() && taskYear === this.currentDate.getFullYear();
            }

            // Apply search filter
            return isVisible && taskText.includes(searchTerm);
        });

        if (filteredTasks.length === 0) {
            this.showNoTasksMessage();
            return;
        }

        // Sort tasks: completed last, then by priority (high to low), then by timestamp
        filteredTasks.sort((a, b) => {
            // Completed tasks come last
            if (a.completed !== b.completed) {
                return a.completed ? 1 : -1;
            }
            // Sort by priority (higher number is lower priority)
            if (a.priority !== b.priority) {
                return a.priority - b.priority;
            }
            // Sort by creation time
            return new Date(a.timestamp) - new Date(b.timestamp);
        });

        filteredTasks.forEach(task => {
            const taskElement = this.renderTaskItem(task);
            taskList.appendChild(taskElement);
        });

        // Hide no tasks message if tasks are present
        const noTasksMessage = document.getElementById('noTasksMessage');
        if (noTasksMessage) noTasksMessage.style.display = 'none';
    }

    // Render a single task list item
    renderTaskItem(task) {
        const li = document.createElement('li');
        li.classList.add('task-item');
        if (task.completed) {
            li.classList.add('completed');
        }

        const priorityClass = task.priority === 1 ? 'high' :
            task.priority === 2 ? 'medium' :
            'low';

        li.innerHTML = `
            <span class="task-checkbox" data-id="${task.id}">
                <i class="fas fa-check"></i>
            </span>
            <div class="task-details">
                <span class="task-text">${task.text}</span>
                <div class="task-meta">
                    <span class="priority-dot ${priorityClass}"></span>
                    <span>${this.formatDate(task.timestamp)}</span>
                </div>
            </div>
            <div class="task-actions">
                <button class="task-action-btn edit-btn" data-id="${task.id}" aria-label="Edit task">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="task-action-btn delete-btn" data-id="${task.id}" aria-label="Delete task">
                    <i class="fas fa-trash-alt"></i>
                </button>
            </div>
        `;

        const checkbox = li.querySelector('.task-checkbox');
        checkbox.addEventListener('click', () => this.toggleCompleted(task.id));

        const editBtn = li.querySelector('.edit-btn');
        editBtn.addEventListener('click', () => this.openEditModal(task.id));

        const deleteBtn = li.querySelector('.delete-btn');
        deleteBtn.addEventListener('click', () => this.openDeleteModal(task.id));

        return li;
    }

    // Display a message when there are no tasks
    showNoTasksMessage() {
        const taskListContainer = document.getElementById('taskListContainer');
        if (!taskListContainer) return;

        let noTasksMessage = document.getElementById('noTasksMessage');
        if (!noTasksMessage) {
            noTasksMessage = document.createElement('div');
            noTasksMessage.id = 'noTasksMessage';
            noTasksMessage.classList.add('no-tasks-message');
            taskListContainer.appendChild(noTasksMessage);
        }

        const texts = this.languageTexts[this.settings.language];
        noTasksMessage.innerHTML = `
            <i class="fas fa-clipboard-list"></i>
            <h3>${texts.noTasksTitle}</h3>
            <p>${texts.noTasksMessage}</p>
        `;
        noTasksMessage.style.display = 'block';
    }

    // Add a new task to the list
    addTask(text, priority) {
        if (!text) {
            this.showNotification("Task cannot be empty", "warning");
            return;
        }
        const newTask = {
            id: Date.now(),
            text: text,
            completed: false,
            timestamp: new Date().toISOString(),
            priority: parseInt(priority, 10)
        };
        this.tasks.push(newTask);
        this.saveData();
        this.renderTasks();
        this.showNotification(this.languageTexts[this.settings.language].taskAdded, "success");
    }

    // Toggle the completion status of a task
    toggleCompleted(id) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.completed = !task.completed;
            this.saveData();
            this.updateStreak();
            this.renderTasks();
        }
    }

    // Delete a task
    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveData();
        this.renderTasks();
        this.updateStreak();
    }

    // Open the edit task modal
    openEditModal(id) {
        const editModal = document.getElementById('editModal');
        const editInput = document.getElementById('editTaskInput');
        const saveBtn = document.getElementById('saveEditBtn');
        const task = this.tasks.find(t => t.id === id);

        if (task && editModal && editInput && saveBtn) {
            editInput.value = task.text;
            saveBtn.dataset.id = task.id; // Store ID on the save button
            editModal.classList.add('active');
        }
    }

    // Save the edited task
    saveEditedTask(id, newText) {
        const task = this.tasks.find(t => t.id === id);
        if (task) {
            task.text = newText;
            this.saveData();
            this.renderTasks();
            this.showNotification(this.languageTexts[this.settings.language].taskUpdated, "success");
            this.closeAllModals();
        }
    }

    // Open the delete confirmation modal
    openDeleteModal(id) {
        const deleteModal = document.getElementById('deleteModal');
        const confirmBtn = document.getElementById('confirmDeleteBtn');
        if (deleteModal && confirmBtn) {
            confirmBtn.dataset.id = id;
            deleteModal.classList.add('active');
        }
    }

    // Close all modals
    closeAllModals() {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.classList.remove('active');
        });
    }

    // Update the streak count
    updateStreak() {
        const today = new Date().toDateString();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayString = yesterday.toDateString();

        const todayTasks = this.tasks.filter(t => new Date(t.timestamp).toDateString() === today);
        const yesterdayTasks = this.tasks.filter(t => new Date(t.timestamp).toDateString() === yesterdayString);
        
        const allTodayCompleted = todayTasks.length > 0 && todayTasks.every(t => t.completed);
        const allYesterdayCompleted = yesterdayTasks.length > 0 && yesterdayTasks.every(t => t.completed);

        // Logic to update streak
        if (allTodayCompleted && !allYesterdayCompleted && this.streak === 0) {
            this.streak = 1;
        } else if (allTodayCompleted && allYesterdayCompleted) {
            // Streak continues, do nothing
        } else if (allTodayCompleted && this.streak > 0) {
            // Do nothing if today's tasks are complete and streak is already active
        } else if (this.streak > 0 && !allTodayCompleted) {
            // Reset streak if today's tasks are not all completed
            this.streak = 0;
        } else if (this.streak === 0 && !allTodayCompleted) {
            // Do nothing if no streak and no completed tasks today
        }
        
        // Final update for today if all tasks are complete
        if (allTodayCompleted && todayTasks.length > 0) {
            this.streak = Math.max(1, this.streak + 1); // Ensure it's at least 1
        }
        
        this.saveData();
    }

    // Get the mentality level based on streak count
    getMentalityLevel(streak) {
        const sortedKeys = Object.keys(this.mentalityLevels).sort((a, b) => a - b);
        let level = "Beginner";
        for (let i = 0; i < sortedKeys.length; i++) {
            if (streak >= sortedKeys[i]) {
                level = this.mentalityLevels[sortedKeys[i]];
            } else {
                break;
            }
        }
        return level;
    }

    // Update the statistics display on the home page
    updateStatsDisplay() {
        const streakCountSpan = document.getElementById('streakCount');
        const tasksTodayCountSpan = document.getElementById('tasksTodayCount');
        const mentalityLevelSpan = document.getElementById('mentalityLevel');
        
        if (streakCountSpan) {
            streakCountSpan.textContent = this.streak;
        }
        
        const today = new Date().toDateString();
        const tasksTodayCount = this.tasks.filter(t => new Date(t.timestamp).toDateString() === today).length;
        if (tasksTodayCountSpan) {
            tasksTodayCountSpan.textContent = tasksTodayCount;
        }
        
        const level = this.getMentalityLevel(this.streak);
        if (mentalityLevelSpan) {
            mentalityLevelSpan.textContent = level;
        }
    }

    // Switch between day, week, and month views
    switchView(view) {
        this.currentView = view;
        document.querySelectorAll('.view-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById(`${view}ViewBtn`).classList.add('active');
        this.renderTasks();
        this.updateDateDisplay();
    }

    // Navigate the calendar display
    navigateDate(direction) {
        if (this.currentView === 'day') {
            this.currentDate.setDate(this.currentDate.getDate() + direction);
        } else if (this.currentView === 'week') {
            this.currentDate.setDate(this.currentDate.getDate() + (direction * 7));
        } else if (this.currentView === 'month') {
            this.currentDate.setMonth(this.currentDate.getMonth() + direction);
        }
        this.updateDateDisplay();
        this.renderTasks();
    }

    // Update the date display
    updateDateDisplay() {
        const dateDisplay = document.getElementById('currentDateDisplay');
        if (!dateDisplay) return;

        let displayString;
        if (this.currentView === 'day') {
            displayString = this.formatDate(this.currentDate.toISOString(), true);
        } else if (this.currentView === 'week') {
            const start = this.getStartOfWeek(this.currentDate);
            const end = this.getEndOfWeek(this.currentDate);
            displayString = `${this.formatDate(start.toISOString())} - ${this.formatDate(end.toISOString())}`;
        } else if (this.currentView === 'month') {
            displayString = this.currentDate.toLocaleString(this.settings.language, { month: 'long', year: 'numeric' });
        }
        dateDisplay.textContent = displayString;
    }

    // Helper function to format date string
    formatDate(dateString, fullFormat = false) {
        const date = new Date(dateString);
        const options = fullFormat ? { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' } : { month: 'short', day: 'numeric' };
        return date.toLocaleDateString(this.settings.language, options);
    }

    // Helper function to get start of the week
    getStartOfWeek(date) {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust for Sunday as the first day of the week
        d.setDate(diff);
        d.setHours(0, 0, 0, 0);
        return d;
    }

    // Helper function to get end of the week
    getEndOfWeek(date) {
        const d = new Date(date);
        const day = d.getDay();
        const diff = d.getDate() + (7 - day) - (day === 0 ? 7 : 0);
        d.setDate(diff);
        d.setHours(23, 59, 59, 999);
        return d;
    }

    // Apply the selected theme
    applyTheme(theme) {
        const appContainer = document.querySelector('.app-container');
        if (appContainer) {
            appContainer.dataset.theme = theme;
        }
        document.getElementById('themeSelect').value = theme;
        this.settings.theme = theme;
        this.saveSettings();
    }

    // Apply the selected language
    applyLanguage(lang) {
        const texts = this.languageTexts[lang];
        if (!texts) return;

        // Apply text to all elements with data-lang attribute
        document.querySelectorAll('[data-lang]').forEach(el => {
            const key = el.dataset.lang;
            if (texts[key]) {
                el.textContent = texts[key];
            }
        });

        // Apply placeholders
        document.getElementById('taskInput').placeholder = texts.addTaskPlaceholder;
        document.getElementById('searchInput').placeholder = texts.searchPlaceholder;
        document.getElementById('editTaskInput').placeholder = texts.editTask;
        
        // Update priority options
        const prioritySelect = document.getElementById('prioritySelect');
        if (prioritySelect) {
            prioritySelect.querySelector('option[value="1"]').textContent = texts.priority1;
            prioritySelect.querySelector('option[value="2"]').textContent = texts.priority2;
            prioritySelect.querySelector('option[value="3"]').textContent = texts.priority3;
        }

        // Update modal messages
        document.getElementById('deleteModalMessage').textContent = texts.deleteMessage;
        document.getElementById('resetModalMessage').textContent = texts.resetMessage;

        this.settings.language = lang;
        this.saveSettings();
        this.renderTasks();
        this.updateDateDisplay();
    }

    // Open the reset data modal
    openResetModal() {
        const resetModal = document.getElementById('resetModal');
        if (resetModal) {
            resetModal.classList.add('active');
        }
    }

    // Reset all application data
    resetData() {
        this.tasks = [];
        this.streak = 0;
        this.settings = {
            theme: 'light',
            language: this.settings.language, // Keep current language
            retentionDays: 30,
            notifications: false
        };
        this.saveData();
        this.saveSettings();
        this.applyTheme(this.settings.theme);
        this.renderTasks();
        this.updateStatsDisplay();
        this.closeAllModals();
        this.showNotification(this.languageTexts[this.settings.language].allDataReset, "danger");
    }

    // Clean old tasks based on retention period
    cleanOldTasks() {
        const retentionDays = this.settings.retentionDays;
        if (retentionDays <= 0) return; // Don't delete if retention is set to 0

        const cutoffDate = new Date();
        cutoffDate.setDate(cutoffDate.getDate() - retentionDays);

        const initialTaskCount = this.tasks.length;
        this.tasks = this.tasks.filter(task => {
            const taskDate = new Date(task.timestamp);
            return taskDate > cutoffDate;
        });

        if (this.tasks.length !== initialTaskCount) {
            this.saveData();
            this.renderTasks();
        }
    }
    
    // Show a custom notification
    showNotification(message, type = 'info') {
        const notification = document.getElementById('custom-notification');
        const notificationMessage = document.getElementById('notification-message');
        if (notification && notificationMessage) {
            notificationMessage.textContent = message;
            notification.className = `custom-notification show ${type}`;
            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }
    }

    // Setup all event listeners for the UI
    setupEventListeners() {
        // Navigation buttons
        document.getElementById('homeBtn').addEventListener('click', () => {
            document.querySelectorAll('.content-section').forEach(section => section.classList.remove('active'));
            document.getElementById('homePage').classList.add('active');
            document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
            document.getElementById('homeBtn').classList.add('active');
        });

        document.getElementById('settingsBtn').addEventListener('click', () => {
            document.querySelectorAll('.content-section').forEach(section => section.classList.remove('active'));
            document.getElementById('settingsPage').classList.add('active');
            document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
            document.getElementById('settingsBtn').classList.add('active');
        });
        
        // Task adding form
        const taskForm = document.getElementById('taskForm');
        if (taskForm) {
            taskForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const taskInput = document.getElementById('taskInput');
                const prioritySelect = document.getElementById('prioritySelect');
                this.addTask(taskInput.value.trim(), prioritySelect.value);
                taskInput.value = ''; // Clear input field
            });
        }
        
        // Task search input
        const searchInput = document.getElementById('searchInput');
        if (searchInput) {
            searchInput.addEventListener('input', () => this.renderTasks());
        }

        // Date navigation
        document.getElementById('prevDayBtn').addEventListener('click', () => this.navigateDate(-1));
        document.getElementById('nextDayBtn').addEventListener('click', () => this.navigateDate(1));
        
        // View switch buttons
        document.getElementById('dayViewBtn').addEventListener('click', () => this.switchView('day'));
        document.getElementById('weekViewBtn').addEventListener('click', () => this.switchView('week'));
        document.getElementById('monthViewBtn').addEventListener('click', () => this.switchView('month'));

        // Edit modal buttons
        document.getElementById('saveEditBtn').addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            const newText = document.getElementById('editTaskInput').value.trim();
            this.saveEditedTask(id, newText);
        });

        document.getElementById('cancelEditBtn').addEventListener('click', () => this.closeAllModals());

        // Delete modal buttons
        document.getElementById('confirmDeleteBtn').addEventListener('click', (e) => {
            const id = parseInt(e.target.dataset.id);
            this.deleteTask(id);
            this.closeAllModals();
        });

        document.getElementById('cancelDeleteBtn').addEventListener('click', () => this.closeAllModals());

        // Reset modal buttons
        document.getElementById('resetDataBtn').addEventListener('click', () => this.openResetModal());
        document.getElementById('confirmResetBtn').addEventListener('click', () => this.resetData());
        document.getElementById('cancelResetBtn').addEventListener('click', () => this.closeAllModals());

        // Settings controls
        document.getElementById('themeSelect').addEventListener('change', (e) => this.applyTheme(e.target.value));
        document.getElementById('languageSelect').addEventListener('change', (e) => this.applyLanguage(e.target.value));
        document.getElementById('retentionDays').addEventListener('change', (e) => {
            this.settings.retentionDays = parseInt(e.target.value);
            this.saveSettings();
            this.cleanOldTasks();
            this.renderTasks();
        });
        document.getElementById('notificationsToggle').addEventListener('change', (e) => {
            this.settings.notifications = e.target.checked;
            this.saveSettings();
            this.showNotification(e.target.checked ? this.languageTexts[this.settings.language].notificationsEnabled : this.languageTexts[this.settings.language].notificationsDisabled, "info");
        });

        // Close modals when clicking outside
        document.querySelectorAll('.modal').forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    modal.classList.remove('active');
                }
            });
        });
    }
}

// Initialize the app when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
    window.taskManager = new TaskManager();
});
