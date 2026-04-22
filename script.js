/**
 * @file script.js
 * TaskFlow — Daily Task Manager
 * Handles all front-end logic: DOM manipulation, task CRUD,
 * streak tracking, statistics, settings, and localStorage persistence.
 */

class TaskManager {
  constructor() {
    this.tasks = [];
    this.currentDate = new Date();
    this.currentView = "day";
    this.settings = {
      theme: "dark",
      language: "en",
      retentionDays: 30,
      notifications: false,
    };
    this.streak = 0;
    this.lastCompletionDate = null;
    this.mentalityLevels = new Map([
      [1, "Beginner"],
      [5, "Focused"],
      [7, "Strong"],
      [14, "Dedicated"],
      [30, "Master"],
      [60, "Legend"],
      [90, "Ultimate Master"],
    ]);
    this.mentalityLevelMeta = [
      { days: 1, name: "Beginner", desc: "Just getting started", tone: "slate" },
      { days: 5, name: "Focused", desc: "Building momentum", tone: "blue" },
      { days: 7, name: "Strong", desc: "One full week", tone: "violet" },
      { days: 14, name: "Dedicated", desc: "Two weeks strong", tone: "amber" },
      { days: 30, name: "Master", desc: "A whole month", tone: "red" },
      { days: 60, name: "Legend", desc: "Two months of discipline", tone: "pink" },
      { days: 90, name: "Ultimate Master", desc: "Three months of mastery", tone: "gold" },
    ];
    this.languageTexts = {
      en: {
        homeTitle: "Home",
        dayStreak: "day streak",
        tasksToday: "tasks today",
        mentality: "Mentality Level",
        addTaskPlaceholder: "Add a new task…",
        noTasksTitle: "No tasks here",
        noTasksMessage: "Add your first task above to get started!",
        priority1: "High",
        priority2: "Medium",
        priority3: "Low",
        addTask: "Add",
        deleteMessage: "Are you sure you want to delete this task?",
        editTask: "Edit Task",
        settingsTitle: "Settings",
        statisticsTitle: "Statistics",
        themeLabel: "Theme",
        languageLabel: "Language",
        retentionLabel: "Task Retention Period",
        notificationsLabel: "Daily Notifications",
        resetData: "Reset All Data",
        confirmReset: "Confirm Reset",
        resetMessage: "Are you sure you want to reset all data? This will delete all your tasks and settings.",
        cancel: "Cancel",
        delete: "Delete",
        save: "Save Changes",
        add: "Add",
        notificationsEnabled: "Notifications enabled",
        notificationsDisabled: "Notifications disabled",
        allDataReset: "All data has been reset",
        taskAdded: "Task added!",
        taskUpdated: "Task updated!",
        statistics: "Statistics",
        taskStatistics: "Task Statistics",
        totalTasksLabel: "Total Tasks",
        completedLabel: "Completed",
        completionRateLabel: "Completion Rate",
        topTasks: "Most Used Tasks",
        completionHistory: "7-Day History",
        lightTheme: "Light",
        darkTheme: "Dark",
        midnightTheme: "Midnight",
        completeAll: "Complete All",
        clearCompleted: "Clear Done",
        retention7: "7 days",
        retention14: "14 days",
        retention30: "30 days",
        retention60: "60 days",
        retentionForever: "Forever",
        english: "EN English",
        czech: "CZ Czech",
        dataManagement: "Data Management",
        exportData: "Export",
        importData: "Import",
        localUsageTitle: "Local usage",
        localStorageUsed: "Storage used",
        localTasksStored: "Tasks stored",
        localCompletedStored: "Completed",
        localLastSaved: "Last saved",
        localStorageHealthy: "Ready",
        dangerZone: "Danger Zone",
        resetAllDataLabel: "Reset all application data",
        confirmDelete: "Delete Task",
        day: "Day",
        week: "Week",
        month: "Month",
        beginnerLevel: "Beginner",
        focusedLevel: "Focused",
        strongLevel: "Strong",
        dedicatedLevel: "Dedicated",
        masterLevel: "Master",
        legendLevel: "Legend",
        ultimateMasterLevel: "Ultimate Master",
        importStatus: "Import Status",
        close: "Got it",
        taskSearchPlaceholder: "Search tasks…",
        dailyBrief: "Daily Brief",
      },
      cs: {
        homeTitle: "Domů",
        dayStreak: "den v řadě",
        tasksToday: "úkolů dnes",
        mentality: "Úroveň Mentality",
        addTaskPlaceholder: "Přidat nový úkol…",
        taskSearchPlaceholder: "Hledat úkoly…",
        noTasksTitle: "Žádné úkoly",
        noTasksMessage: "Přidejte svůj první úkol a začněte!",
        priority1: "Vysoká",
        priority2: "Střední",
        priority3: "Nízká",
        addTask: "Přidat",
        deleteMessage: "Opravdu chcete smazat tento úkol?",
        editTask: "Upravit Úkol",
        settingsTitle: "Nastavení",
        statisticsTitle: "Statistiky",
        themeLabel: "Téma",
        languageLabel: "Jazyk",
        retentionLabel: "Doba uchovávání úkolů",
        notificationsLabel: "Denní upozornění",
        resetData: "Resetovat Všechna Data",
        confirmReset: "Potvrdit Reset",
        resetMessage: "Opravdu chcete resetovat všechna data?",
        cancel: "Zrušit",
        delete: "Smazat",
        save: "Uložit",
        add: "Přidat",
        notificationsEnabled: "Upozornění povolena",
        notificationsDisabled: "Upozornění zakázána",
        allDataReset: "Všechna data byla resetována",
        taskAdded: "Úkol přidán!",
        taskUpdated: "Úkol upraven!",
        statistics: "Statistiky",
        taskStatistics: "Statistiky úkolů",
        totalTasksLabel: "Celkem úkolů",
        completedLabel: "Dokončeno",
        completionRateLabel: "Úspěšnost",
        topTasks: "Nejčastější úkoly",
        completionHistory: "7-denní historie",
        lightTheme: "Světlý",
        darkTheme: "Tmavý",
        midnightTheme: "Midnight",
        completeAll: "Dokončit vše",
        clearCompleted: "Vymazat hotové",
        retention7: "7 dní",
        retention14: "14 dní",
        retention30: "30 dní",
        retention60: "60 dní",
        retentionForever: "Navždy",
        english: "EN Angličtina",
        czech: "CZ Čeština",
        dataManagement: "Správa Dat",
        exportData: "Exportovat",
        importData: "Importovat",
        localUsageTitle: "Místní využití",
        localStorageUsed: "Využité úložiště",
        localTasksStored: "Uložené úkoly",
        localCompletedStored: "Dokončeno",
        localLastSaved: "Poslední uložení",
        localStorageHealthy: "Připraveno",
        dangerZone: "Nebezpečná zóna",
        resetAllDataLabel: "Resetovat všechna data aplikace",
        confirmDelete: "Smazat úkol",
        day: "Den",
        week: "Týden",
        month: "Měsíc",
        beginnerLevel: "Začátečník",
        focusedLevel: "Soustředěný",
        strongLevel: "Silný",
        dedicatedLevel: "Oddaný",
        masterLevel: "Mistr",
        legendLevel: "Legenda",
        ultimateMasterLevel: "Ultimátní Mistr",
        importStatus: "Stav Importu",
        close: "Rozumím",
        dailyBrief: "Denní přehled",
      },
    };
    this.taskStats = {};
    this.reviews = {};
    this.energyMode = "normal";
    this.focusSessions = [];
    this.lastDayCompleteShown = "";
    this.uiState = { searchQuery: "", filter: "all", sortBy: "custom" };
    this.eventListeners = new Map();
    this.timeInterval = null;
    this.backupInterval = null;
    this.reminderInterval = null;
    this.focusTimerInterval = null;
    this.focusTimerSeconds = 25 * 60;
    this.completionChart = null;
    this.activeTaskId = null;
    this.draggedTaskId = null;
    this.dragTargetTaskId = null;
    this.dragInsertBefore = true;
    this.pointerDrag = null;
    this.dragPreviewEl = null;
    this.dragPreviewPoint = null;
    this.dragMoveFrame = null;
    this.notificationTimeout = null;
    this.notificationHideTimeout = null;
    this.commandPaletteCommands = [];

    this.debounceRenderTasks = this.debounce(() => this.renderTasks(), 300);

    this.handleSearchInput = this.handleSearchInput.bind(this);
    this.handleFilterChange = this.handleFilterChange.bind(this);
    this.handleTaskAction = this.handleTaskAction.bind(this);
    this.handleKeyDown = this.handleKeyDown.bind(this);
    this.handleModalClick = this.handleModalClick.bind(this);

    this.init();
  }

  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => { clearTimeout(timeout); func(...args); };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  async init() {
    try {
      this.loadData();
      this.materializeRecurringTasks();
      this.checkStreakOnStartup();
      this.applyTheme(this.settings.theme);
      this.applyLanguage(this.settings.language);
      this.setupEventListeners();
      this.setupCommandPalette();
      this.renderTasks();
      this.updateStatsDisplay();
      this.updateEnergyModeUI();
      this.cleanOldTasks();
      this.updateDateDisplay();
      this.updateCurrentTime();
      this.updateSidebarDate();
      this.updateGreeting();
      this.setupAutoBackup();
      this.setupReminderChecks();
      this.loadSettingsForm();
      this.timeInterval = setInterval(() => {
        this.updateCurrentTime();
        this.updateSidebarDate();
      }, 1000);

      setTimeout(() => {
        const loadingIndicator = document.getElementById("loadingIndicator");
        if (loadingIndicator) {
          loadingIndicator.style.opacity = "0";
          setTimeout(() => loadingIndicator.style.display = "none", 400);
        }
      }, 800);
    } catch (error) {
      console.error("Initialization error:", error);
      this.showNotification("Failed to initialize app", "danger");
    }
  }

  updateGreeting() {
    const greetingEl = document.getElementById("heroGreeting");
    if (!greetingEl) return;
    const hour = new Date().getHours();
    let greeting = "Good morning";
    if (hour >= 12 && hour < 17) greeting = "Good afternoon";
    else if (hour >= 17) greeting = "Good evening";
    greetingEl.textContent = greeting;
  }

  updateSidebarDate() {
    const now = new Date();
    const dateEls = [document.getElementById("sidebarDateLabel"), document.getElementById("mobileDateLabel")];
    const dateText = now.toLocaleDateString(this.settings.language, {
      month: "long", day: "numeric"
    });
    const shortDateText = now.toLocaleDateString(this.settings.language, {
      weekday: "short", month: "short", day: "numeric"
    });
    dateEls.forEach((el) => {
      if (el) el.textContent = el.id === "mobileDateLabel" ? shortDateText : dateText;
    });
  }

  // ──────────── STREAK ────────────
  checkStreakOnStartup() {
    this.recalculateStreak();
    this.saveData();
  }

  // ──────────── EVENT LISTENERS ────────────
  setupEventListeners() {
    const listeners = [
      { element: document.getElementById("taskSearch"), event: "input", handler: this.handleSearchInput },
      { element: document.getElementById("filterSelect"), event: "change", handler: this.handleFilterChange },
      { element: document.getElementById("taskList"), event: "click", handler: this.handleTaskAction },
      { element: document, event: "keydown", handler: this.handleKeyDown },
    ];

    listeners.forEach(({ element, event, handler }) => {
      if (element) {
        element.addEventListener(event, handler);
        const key = `${event}-${element.id || "document"}`;
        this.eventListeners.set(key, { element, event, handler });
      }
    });

    document.querySelectorAll(".modal").forEach((modal) => {
      modal.addEventListener("click", this.handleModalClick);
      this.eventListeners.set(`click-${modal.id}`, { element: modal, event: "click", handler: this.handleModalClick });
    });

    // Task form
    const taskForm = document.getElementById("taskForm");
    if (taskForm) {
      const handler = (e) => {
        e.preventDefault();
        const taskInput = document.getElementById("taskInput");
        const prioritySelect = document.getElementById("prioritySelect");
        const taskCategory = document.getElementById("taskCategory");
        const taskDueDate = document.getElementById("taskDueDate");
        const taskRecurrence = document.getElementById("taskRecurrence");
        const taskReminderTime = document.getElementById("taskReminderTime");
        const taskSubtasks = document.getElementById("taskSubtasks");
        const taskNotes = document.getElementById("taskNotes");
        if (taskInput && prioritySelect) {
          this.addTask(
            taskInput.value.trim(),
            prioritySelect.value,
            taskCategory ? taskCategory.value : "",
            taskDueDate ? taskDueDate.value : "",
            {
              recurrence: taskRecurrence ? taskRecurrence.value : "none",
              customDays: this.getSelectedCustomDays("taskCustomDays"),
              reminderTime: taskReminderTime ? taskReminderTime.value : "",
              subtasks: this.parseSubtasks(taskSubtasks ? taskSubtasks.value : ""),
              notes: taskNotes ? taskNotes.value.trim() : "",
            }
          );
          taskInput.value = "";
          if (taskDueDate) taskDueDate.value = "";
          if (taskReminderTime) taskReminderTime.value = "";
          if (taskSubtasks) taskSubtasks.value = "";
          if (taskNotes) taskNotes.value = "";
          this.setSelectedCustomDays("taskCustomDays", []);
          const taskOptions = document.querySelector(".task-options");
          if (taskOptions) taskOptions.removeAttribute("open");
        }
      };
      taskForm.addEventListener("submit", handler);
      this.eventListeners.set("submit-taskForm", { element: taskForm, event: "submit", handler });
    }

    // Sidebar navigation
    const navConfig = [
      { id: "homeBtn", mobileId: "mobileHomeBtn", page: "homePage" },
      { id: "statsBtn", mobileId: "mobileStatsBtn", page: "statsPage", callback: () => this.updateStatisticsPage() },
      { id: "insightsBtn", mobileId: "mobileInsightsBtn", page: "insightsPage", callback: () => this.updateInsightsPage() },
      { id: "settingsBtn", mobileId: "mobileSettingsBtn", page: "settingsPage", callback: () => this.updateDataUsageDisplay() },
    ];

    navConfig.forEach(({ id, mobileId, page, callback }) => {
      const navigateTo = () => {
        document.querySelectorAll(".content-section").forEach((s) => {
          s.classList.remove("active");
          s.setAttribute("hidden", "true");
        });
        const targetSection = document.getElementById(page);
        if (targetSection) {
          targetSection.classList.add("active");
          targetSection.removeAttribute("hidden");
        }
        // Sidebar buttons
        document.querySelectorAll(".nav-btn").forEach((b) => {
          b.classList.remove("active");
          b.setAttribute("aria-pressed", "false");
        });
        document.querySelectorAll(".mobile-nav-btn").forEach((b) => b.classList.remove("active"));
        const sidebarBtn = document.getElementById(id);
        if (sidebarBtn) { sidebarBtn.classList.add("active"); sidebarBtn.setAttribute("aria-pressed", "true"); }
        const mobileBtn = document.getElementById(mobileId);
        if (mobileBtn) mobileBtn.classList.add("active");
        if (callback) callback();
      };

      [id, mobileId].forEach((btnId) => {
        const btn = document.getElementById(btnId);
        if (btn) {
          btn.addEventListener("click", navigateTo);
          this.eventListeners.set(`click-${btnId}`, { element: btn, event: "click", handler: navigateTo });
        }
      });
    });

    // Date navigation
    const prevDayBtn = document.getElementById("prevDayBtn");
    if (prevDayBtn) {
      const handler = () => this.navigateDate(-1);
      prevDayBtn.addEventListener("click", handler);
      this.eventListeners.set("click-prevDayBtn", { element: prevDayBtn, event: "click", handler });
    }
    const nextDayBtn = document.getElementById("nextDayBtn");
    if (nextDayBtn) {
      const handler = () => this.navigateDate(1);
      nextDayBtn.addEventListener("click", handler);
      this.eventListeners.set("click-nextDayBtn", { element: nextDayBtn, event: "click", handler });
    }

    // View buttons
    ["day", "week", "month"].forEach((view) => {
      const btn = document.getElementById(`${view}ViewBtn`);
      if (btn) {
        const handler = () => this.switchView(view);
        btn.addEventListener("click", handler);
        this.eventListeners.set(`click-${view}ViewBtn`, { element: btn, event: "click", handler });
      }
    });

    // Quick actions
    const completeAllBtn = document.getElementById("completeAllBtn");
    if (completeAllBtn) {
      const handler = () => this.completeAllTasks();
      completeAllBtn.addEventListener("click", handler);
      this.eventListeners.set("click-completeAllBtn", { element: completeAllBtn, event: "click", handler });
    }
    const clearCompletedBtn = document.getElementById("clearCompletedBtn");
    if (clearCompletedBtn) {
      const handler = () => this.clearCompletedTasks();
      clearCompletedBtn.addEventListener("click", handler);
      this.eventListeners.set("click-clearCompletedBtn", { element: clearCompletedBtn, event: "click", handler });
    }
    const exportCalendarBtn = document.getElementById("exportCalendarBtn");
    if (exportCalendarBtn) {
      const handler = () => this.exportCalendar();
      exportCalendarBtn.addEventListener("click", handler);
      this.eventListeners.set("click-exportCalendarBtn", { element: exportCalendarBtn, event: "click", handler });
    }

    const morningRitualBtn = document.getElementById("morningRitualBtn");
    if (morningRitualBtn) {
      const handler = () => this.pickMorningTopThree();
      morningRitualBtn.addEventListener("click", handler);
      this.eventListeners.set("click-morningRitualBtn", { element: morningRitualBtn, event: "click", handler });
    }
    const eveningReviewBtn = document.getElementById("eveningReviewBtn");
    if (eveningReviewBtn) {
      const handler = () => this.openReviewModal();
      eveningReviewBtn.addEventListener("click", handler);
      this.eventListeners.set("click-eveningReviewBtn", { element: eveningReviewBtn, event: "click", handler });
    }
    const focusFirstBtn = document.getElementById("focusFirstBtn");
    if (focusFirstBtn) {
      const handler = () => this.openFocusMode();
      focusFirstBtn.addEventListener("click", handler);
      this.eventListeners.set("click-focusFirstBtn", { element: focusFirstBtn, event: "click", handler });
    }

    const taskTemplate = document.getElementById("taskTemplate");
    if (taskTemplate) {
      const handler = (e) => { if (e.target.value) { this.applyTaskTemplate(e.target.value); e.target.value = ""; } };
      taskTemplate.addEventListener("change", handler);
      this.eventListeners.set("change-taskTemplate", { element: taskTemplate, event: "change", handler });
    }

    const taskRecurrence = document.getElementById("taskRecurrence");
    if (taskRecurrence) {
      const handler = () => this.toggleCustomDays("taskRecurrence", "taskCustomDays");
      taskRecurrence.addEventListener("change", handler);
      this.eventListeners.set("change-taskRecurrence", { element: taskRecurrence, event: "change", handler });
      handler();
    }

    const editRecurrence = document.getElementById("editRecurrence");
    if (editRecurrence) {
      const handler = () => this.toggleCustomDays("editRecurrence", "editCustomDays");
      editRecurrence.addEventListener("change", handler);
      this.eventListeners.set("change-editRecurrence", { element: editRecurrence, event: "change", handler });
    }

    document.querySelectorAll(".energy-btn").forEach((btn) => {
      const handler = () => this.setEnergyMode(btn.dataset.energy);
      btn.addEventListener("click", handler);
      this.eventListeners.set(`click-energy-${btn.dataset.energy}`, { element: btn, event: "click", handler });
    });

    const taskList = document.getElementById("taskList");
    if (taskList) {
      const dragStart = (e) => this.handleDragStart(e);
      const dragOver = (e) => this.handleDragOver(e);
      const drop = (e) => this.handleDrop(e);
      const dragEnd = () => this.clearTaskDragState();
      const pointerDown = (e) => this.handlePointerDragStart(e);
      const pointerMove = (e) => this.handlePointerDragMove(e);
      const pointerUp = (e) => this.handlePointerDragEnd(e);
      taskList.addEventListener("dragstart", dragStart);
      taskList.addEventListener("dragover", dragOver);
      taskList.addEventListener("drop", drop);
      taskList.addEventListener("dragend", dragEnd);
      taskList.addEventListener("pointerdown", pointerDown);
      document.addEventListener("pointermove", pointerMove);
      document.addEventListener("pointerup", pointerUp);
      document.addEventListener("pointercancel", pointerUp);
      this.eventListeners.set("dragstart-taskList", { element: taskList, event: "dragstart", handler: dragStart });
      this.eventListeners.set("dragover-taskList", { element: taskList, event: "dragover", handler: dragOver });
      this.eventListeners.set("drop-taskList", { element: taskList, event: "drop", handler: drop });
      this.eventListeners.set("dragend-taskList", { element: taskList, event: "dragend", handler: dragEnd });
      this.eventListeners.set("pointerdown-taskList", { element: taskList, event: "pointerdown", handler: pointerDown });
      this.eventListeners.set("pointermove-document", { element: document, event: "pointermove", handler: pointerMove });
      this.eventListeners.set("pointerup-document", { element: document, event: "pointerup", handler: pointerUp });
      this.eventListeners.set("pointercancel-document", { element: document, event: "pointercancel", handler: pointerUp });
    }

    // Modal buttons
    const modalButtons = [
      {
        id: "saveEditBtn",
        handler: (e) => {
          const id = parseInt(e.currentTarget.dataset.id);
          const editTaskInput = document.getElementById("editTaskInput");
          const editPriority = document.getElementById("editPrioritySelect");
          const editCategory = document.getElementById("editCategory");
          const editDueDate = document.getElementById("editDueDate");
          const editRecurrence = document.getElementById("editRecurrence");
          const editReminderTime = document.getElementById("editReminderTime");
          const editSubtasks = document.getElementById("editSubtasks");
          const editNotes = document.getElementById("editNotes");
          if (editTaskInput) {
            this.saveEditedTask(
              id,
              editTaskInput.value.trim(),
              editPriority ? editPriority.value : "2",
              editCategory ? editCategory.value : "",
              editDueDate ? editDueDate.value : "",
              {
                recurrence: editRecurrence ? editRecurrence.value : "none",
                customDays: this.getSelectedCustomDays("editCustomDays"),
                reminderTime: editReminderTime ? editReminderTime.value : "",
                subtasks: this.parseSubtasks(editSubtasks ? editSubtasks.value : ""),
                notes: editNotes ? editNotes.value.trim() : "",
              }
            );
          }
        },
      },
      { id: "cancelEditBtn", handler: () => this.closeAllModals() },
      {
        id: "confirmDeleteBtn",
        handler: (e) => { this.deleteTask(parseInt(e.currentTarget.dataset.id)); this.closeAllModals(); },
      },
      { id: "cancelDeleteBtn", handler: () => this.closeAllModals() },
      { id: "resetDataBtn", handler: () => this.openResetModal() },
      { id: "confirmResetBtn", handler: () => this.resetData() },
      { id: "cancelResetBtn", handler: () => this.closeAllModals() },
      { id: "closeMentalityBtn", handler: () => this.closeAllModals() },
      { id: "exportDataBtn", handler: () => this.exportData() },
      { id: "exportBackupReminderBtn", handler: () => this.exportData() },
      {
        id: "importDataBtn",
        handler: () => { const f = document.getElementById("importFile"); if (f) f.click(); },
      },
      { id: "closeImportBtn", handler: () => this.closeAllModals() },
      { id: "closeFocusBtn", handler: () => this.closeAllModals() },
      { id: "startFocusTimerBtn", handler: () => this.startFocusTimer() },
      { id: "pauseFocusTimerBtn", handler: () => this.pauseFocusTimer() },
      { id: "completeFocusTaskBtn", handler: () => this.completeFocusedTask() },
      { id: "cancelReviewBtn", handler: () => this.closeAllModals() },
      { id: "saveReviewBtn", handler: () => this.saveEveningReview() },
      { id: "closeDayCompleteBtn", handler: () => this.closeAllModals() },
      { id: "saveDayCompleteBtn", handler: () => this.saveDayCompleteReflection() },
    ];

    modalButtons.forEach(({ id, handler }) => {
      const element = document.getElementById(id);
      if (element) {
        element.addEventListener("click", handler);
        this.eventListeners.set(`click-${id}`, { element, event: "click", handler });
      }
    });

    const importFile = document.getElementById("importFile");
    if (importFile) {
      const handler = (e) => {
        if (e.target.files.length > 0) this.importData(e.target.files[0]);
        e.target.value = "";
      };
      importFile.addEventListener("change", handler);
      this.eventListeners.set("change-importFile", { element: importFile, event: "change", handler });
    }

    // Mentality card
    const mentalityCard = document.getElementById("mentalityCard");
    if (mentalityCard) {
      const handler = () => this.openMentalityModal();
      const keyHandler = (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.openMentalityModal(); }
      };
      mentalityCard.addEventListener("click", handler);
      mentalityCard.addEventListener("keydown", keyHandler);
      this.eventListeners.set("click-mentalityCard", { element: mentalityCard, event: "click", handler });
      this.eventListeners.set("keydown-mentalityCard", { element: mentalityCard, event: "keydown", handler: keyHandler });
    }

    // Settings
    const themeSelect = document.getElementById("themeSelect");
    if (themeSelect) {
      const handler = (e) => this.applyTheme(e.target.value);
      themeSelect.addEventListener("change", handler);
      this.eventListeners.set("change-themeSelect", { element: themeSelect, event: "change", handler });
    }
    const languageSelect = document.getElementById("languageSelect");
    if (languageSelect) {
      const handler = (e) => this.applyLanguage(e.target.value);
      languageSelect.addEventListener("change", handler);
      this.eventListeners.set("change-languageSelect", { element: languageSelect, event: "change", handler });
    }
    const retentionDays = document.getElementById("retentionDays");
    if (retentionDays) {
      const handler = (e) => { this.settings.retentionDays = parseInt(e.target.value); this.saveSettings(); this.cleanOldTasks(); };
      retentionDays.addEventListener("change", handler);
      this.eventListeners.set("change-retentionDays", { element: retentionDays, event: "change", handler });
    }
    const notificationsToggle = document.getElementById("notificationsToggle");
    if (notificationsToggle) {
      const handler = (e) => {
        this.settings.notifications = e.target.checked;
        e.target.setAttribute("aria-checked", String(e.target.checked));
        this.saveSettings();
        this.toggleNotifications(this.settings.notifications);
      };
      notificationsToggle.addEventListener("change", handler);
      this.eventListeners.set("change-notificationsToggle", { element: notificationsToggle, event: "change", handler });
    }
  }

  loadSettingsForm() {
    const themeSelect = document.getElementById("themeSelect");
    if (themeSelect) themeSelect.value = this.settings.theme;
    const languageSelect = document.getElementById("languageSelect");
    if (languageSelect) languageSelect.value = this.settings.language;
    const retentionDays = document.getElementById("retentionDays");
    if (retentionDays) retentionDays.value = this.settings.retentionDays;
    const notificationsToggle = document.getElementById("notificationsToggle");
    if (notificationsToggle) {
      notificationsToggle.checked = this.settings.notifications;
      notificationsToggle.setAttribute("aria-checked", String(this.settings.notifications));
    }
    this.updateDataUsageDisplay();
  }

  cleanupEventListeners() {
    for (const [, { element, event, handler }] of this.eventListeners) {
      element.removeEventListener(event, handler);
    }
    this.eventListeners.clear();
  }

  // ──────────── HANDLERS ────────────
  handleSearchInput(e) { this.uiState.searchQuery = e.target.value; this.debounceRenderTasks(); }
  handleFilterChange(e) { this.uiState.filter = e.target.value; this.renderTasks(); }
  handleSortChange() { this.renderTasks(); }

  handleTaskAction(e) {
    const checkbox = e.target.closest(".task-checkbox");
    const subtaskCheckbox = e.target.closest(".subtask-checkbox");
    const emptyTemplateBtn = e.target.closest(".empty-template-btn");
    const emptyActionBtn = e.target.closest(".empty-action-btn");
    const editBtn = e.target.closest(".edit-btn");
    const deleteBtn = e.target.closest(".delete-btn");
    const focusBtn = e.target.closest(".focus-btn");
    const moveUpBtn = e.target.closest(".move-up-btn");
    const moveDownBtn = e.target.closest(".move-down-btn");
    if (checkbox) { this.toggleTask(parseInt(checkbox.dataset.id)); }
    else if (subtaskCheckbox) { this.toggleSubtask(parseInt(subtaskCheckbox.dataset.id), parseInt(subtaskCheckbox.dataset.index)); }
    else if (emptyTemplateBtn) { this.applyTaskTemplate(emptyTemplateBtn.dataset.template); }
    else if (emptyActionBtn) { this.runEmptyAction(emptyActionBtn.dataset.action); }
    else if (editBtn) { this.openEditModal(parseInt(editBtn.dataset.id)); }
    else if (focusBtn) { this.openFocusMode(parseInt(focusBtn.dataset.id)); }
    else if (moveUpBtn) { this.moveTask(parseInt(moveUpBtn.dataset.id), -1); }
    else if (moveDownBtn) { this.moveTask(parseInt(moveDownBtn.dataset.id), 1); }
    else if (deleteBtn) {
      const id = parseInt(deleteBtn.dataset.id);
      const deleteModal = document.getElementById("deleteModal");
      const confirmDeleteBtn = document.getElementById("confirmDeleteBtn");
      if (deleteModal && confirmDeleteBtn) {
        confirmDeleteBtn.dataset.id = id;
        deleteModal.classList.add("active");
        deleteModal.removeAttribute("hidden");
      }
    }
  }

  handleModalClick(e) { if (e.target === e.currentTarget) this.closeAllModals(); }
  handleKeyDown(e) {
    if (e.key === "Escape") this.closeAllModals();
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      this.openCommandPalette();
      return;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "f") {
      e.preventDefault();
      const searchInput = document.getElementById("taskSearch");
      if (searchInput) searchInput.focus();
    }
  }

  applyUIState() {
    const taskSearch = document.getElementById("taskSearch");
    const filterSelect = document.getElementById("filterSelect");
    if (taskSearch) taskSearch.value = this.uiState.searchQuery;
    if (filterSelect) filterSelect.value = this.uiState.filter;
    this.renderTasks();
  }

  // ──────────── DATA PERSISTENCE ────────────
  setupCommandPalette() {
    this.commandPaletteCommands = [
      { id: "add-task", label: "Add task", icon: "fa-plus", action: () => this.focusTaskInput() },
      { id: "start-focus", label: "Start focus", icon: "fa-bullseye", action: () => this.openFocusMode() },
      { id: "settings", label: "Go to settings", icon: "fa-gear", action: () => this.navigateByPage("settingsPage") },
      { id: "theme", label: "Switch theme", icon: "fa-palette", action: () => this.cycleTheme() },
      { id: "stats", label: "Open stats", icon: "fa-chart-line", action: () => this.navigateByPage("statsPage") },
      { id: "plan-day", label: "Plan day", icon: "fa-sun", action: () => this.pickMorningTopThree() },
      { id: "insights", label: "Open insights", icon: "fa-calendar-days", action: () => this.navigateByPage("insightsPage") },
    ];
    const input = document.getElementById("commandPaletteInput");
    if (input) {
      const handler = () => this.renderCommandPalette(input.value);
      input.addEventListener("input", handler);
      this.eventListeners.set("input-commandPaletteInput", { element: input, event: "input", handler });
    }
  }

  navigateByPage(pageId) {
    const map = { homePage: "homeBtn", statsPage: "statsBtn", insightsPage: "insightsBtn", settingsPage: "settingsBtn" };
    const btn = document.getElementById(map[pageId]);
    if (btn) btn.click();
  }

  focusTaskInput() {
    this.navigateByPage("homePage");
    const input = document.getElementById("taskInput");
    if (input) setTimeout(() => input.focus(), 50);
  }

  cycleTheme() {
    const themes = ["dark", "midnight", "light"];
    const index = themes.indexOf(this.settings.theme);
    this.applyTheme(themes[(index + 1) % themes.length]);
    this.showNotification(`Theme: ${this.settings.theme}`, "info");
  }

  openCommandPalette() {
    const modal = document.getElementById("commandPalette");
    const input = document.getElementById("commandPaletteInput");
    if (!modal || !input) return;
    input.value = "";
    this.renderCommandPalette();
    modal.classList.add("active");
    modal.removeAttribute("hidden");
    setTimeout(() => input.focus(), 50);
  }

  renderCommandPalette(query = "") {
    const list = document.getElementById("commandPaletteList");
    if (!list) return;
    const normalized = query.trim().toLowerCase();
    const commands = this.commandPaletteCommands.filter((command) => command.label.toLowerCase().includes(normalized));
    list.innerHTML = commands.map((command) => `
      <button type="button" class="command-item" data-command="${command.id}">
        <i class="fas ${command.icon}" aria-hidden="true"></i>
        <span>${this.escapeHtml(command.label)}</span>
      </button>
    `).join("");
    list.querySelectorAll(".command-item").forEach((button) => {
      button.addEventListener("click", () => {
        const command = this.commandPaletteCommands.find((item) => item.id === button.dataset.command);
        this.closeAllModals();
        if (command) command.action();
      });
    });
  }

  loadData() {
    try {
      const savedTasks = localStorage.getItem("tasks");
      if (savedTasks) this.tasks = this.normalizeTasks(JSON.parse(savedTasks));
      const savedSettings = localStorage.getItem("settings");
      if (savedSettings) this.settings = this.normalizeSettings(JSON.parse(savedSettings));
      const savedStreak = localStorage.getItem("streak");
      if (savedStreak) this.streak = parseInt(savedStreak);
      const savedLastCompletionDate = localStorage.getItem("lastCompletionDate");
      if (savedLastCompletionDate) this.lastCompletionDate = this.getDateKey(savedLastCompletionDate);
      const savedTaskStats = localStorage.getItem("taskStats");
      if (savedTaskStats) this.taskStats = this.normalizeTaskStats(JSON.parse(savedTaskStats));
      const savedReviews = localStorage.getItem("reviews");
      if (savedReviews) this.reviews = this.normalizeReviews(JSON.parse(savedReviews));
      const savedEnergyMode = localStorage.getItem("energyMode");
      if (["low", "normal", "high"].includes(savedEnergyMode)) this.energyMode = savedEnergyMode;
      const savedFocusSessions = localStorage.getItem("focusSessions");
      if (savedFocusSessions) this.focusSessions = this.normalizeFocusSessions(JSON.parse(savedFocusSessions));
      const savedLastDayCompleteShown = localStorage.getItem("lastDayCompleteShown");
      if (savedLastDayCompleteShown) this.lastDayCompleteShown = this.getDateKey(savedLastDayCompleteShown) || "";
      const savedUIState = localStorage.getItem("uiState");
      if (savedUIState) this.uiState = this.normalizeUIState(JSON.parse(savedUIState));
    } catch (error) {
      console.error("Error loading data:", error);
      this.tasks = [];
      this.taskStats = {};
      this.reviews = {};
      this.energyMode = "normal";
      this.focusSessions = [];
      this.lastDayCompleteShown = "";
      this.uiState = this.normalizeUIState();
    }
  }

  saveData() {
    try {
      localStorage.setItem("tasks", JSON.stringify(this.tasks));
      localStorage.setItem("streak", this.streak.toString());
      localStorage.setItem("lastCompletionDate", this.lastCompletionDate || "");
      localStorage.setItem("taskStats", JSON.stringify(this.taskStats));
      localStorage.setItem("reviews", JSON.stringify(this.reviews));
      localStorage.setItem("energyMode", this.energyMode);
      localStorage.setItem("focusSessions", JSON.stringify(this.focusSessions));
      localStorage.setItem("lastDayCompleteShown", this.lastDayCompleteShown || "");
      localStorage.setItem("uiState", JSON.stringify(this.uiState));
      localStorage.setItem("lastSaved", new Date().toISOString());
      this.updateDataUsageDisplay();
    } catch (error) {
      console.error("Error saving data:", error);
    }
  }

  saveSettings() {
    try {
      localStorage.setItem("settings", JSON.stringify(this.settings));
      localStorage.setItem("lastSaved", new Date().toISOString());
      this.updateDataUsageDisplay();
    }
    catch (error) { console.error("Error saving settings:", error); }
  }

  setupAutoBackup() { this.backupInterval = setInterval(() => this.saveData(), 60000); }

  getByteSize(value) {
    return new Blob([String(value || "")]).size;
  }

  formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "0 KB";
    const units = ["B", "KB", "MB"];
    let value = bytes;
    let unitIndex = 0;
    while (value >= 1024 && unitIndex < units.length - 1) {
      value /= 1024;
      unitIndex += 1;
    }
    return `${value >= 10 || unitIndex === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[unitIndex]}`;
  }

  getLocalStorageUsage() {
    const appKeys = ["tasks", "settings", "streak", "lastCompletionDate", "taskStats", "reviews", "energyMode", "focusSessions", "lastDayCompleteShown", "uiState", "lastSaved", "lastExportDate"];
    const appBytes = appKeys.reduce((sum, key) => sum + this.getByteSize(localStorage.getItem(key)), 0);
    let totalBytes = 0;
    for (let index = 0; index < localStorage.length; index += 1) {
      const key = localStorage.key(index);
      totalBytes += this.getByteSize(key) + this.getByteSize(localStorage.getItem(key));
    }
    return { appBytes, totalBytes };
  }

  updateDataUsageDisplay() {
    const storageValue = document.getElementById("localStorageUsedValue");
    const tasksValue = document.getElementById("localTasksStoredValue");
    const completedValue = document.getElementById("localCompletedStoredValue");
    const lastSavedValue = document.getElementById("localLastSavedValue");
    const health = document.getElementById("localDataHealth");
    const backupTaskCount = document.getElementById("backupTaskCount");
    const backupLastExport = document.getElementById("backupLastExport");
    if (!storageValue && !tasksValue && !completedValue && !lastSavedValue && !health && !backupTaskCount && !backupLastExport) return;

    const { appBytes, totalBytes } = this.getLocalStorageUsage();
    const completed = this.tasks.filter((task) => task.completed).length;
    const lastSaved = localStorage.getItem("lastSaved");
    const lastExport = localStorage.getItem("lastExportDate");
    const texts = this.languageTexts[this.settings.language] || this.languageTexts.en;
    const appSize = this.formatBytes(appBytes);
    const totalSize = this.formatBytes(totalBytes);

    if (storageValue) storageValue.textContent = `${appSize} / ${totalSize}`;
    if (tasksValue) tasksValue.textContent = this.tasks.length.toString();
    if (completedValue) completedValue.textContent = completed.toString();
    if (lastSavedValue) {
      lastSavedValue.textContent = lastSaved
        ? new Date(lastSaved).toLocaleString(this.settings.language, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })
        : (this.settings.language === "cs" ? "Nikdy" : "Never");
    }
    if (health) health.textContent = texts.localStorageHealthy;
    if (backupTaskCount) {
      backupTaskCount.textContent = `You have ${this.tasks.length} task${this.tasks.length === 1 ? "" : "s"} saved locally`;
    }
    if (backupLastExport) {
      backupLastExport.textContent = lastExport
        ? `Last backup: ${new Date(lastExport).toLocaleString(this.settings.language, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" })}`
        : "Last backup: never";
    }
  }

  getDateKey(dateInput = new Date()) {
    if (dateInput === null || dateInput === "") return null;
    if (typeof dateInput === "string" && /^\d{4}-\d{2}-\d{2}$/.test(dateInput)) return dateInput;
    const date = new Date(dateInput);
    if (Number.isNaN(date.getTime())) return null;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  }

  dateKeyToDate(dateKey) {
    return new Date(`${dateKey}T00:00:00`);
  }

  daysBetweenDateKeys(startKey, endKey) {
    const start = this.dateKeyToDate(startKey);
    const end = this.dateKeyToDate(endKey);
    if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0;
    return Math.round((end - start) / (1000 * 60 * 60 * 24));
  }

  getTaskDate(task) {
    if (task.dueDate) return this.dateKeyToDate(task.dueDate);
    return new Date(task.timestamp);
  }

  getTaskDateKey(task) {
    return task.dueDate || this.getDateKey(task.timestamp);
  }

  getCompletionDateKey(task) {
    if (!task.completed) return null;
    return this.getDateKey(task.completedAt || task.timestamp);
  }

  isTaskInCurrentRange(task) {
    const taskDate = this.getTaskDate(task);
    if (Number.isNaN(taskDate.getTime())) return false;
    if (this.currentView === "day") {
      return this.getTaskDateKey(task) === this.getDateKey(this.currentDate);
    }
    if (this.currentView === "week") {
      const start = this.getStartOfWeek(this.currentDate);
      const end = this.getEndOfWeek(this.currentDate);
      return taskDate >= start && taskDate <= end;
    }
    return taskDate.getMonth() === this.currentDate.getMonth() && taskDate.getFullYear() === this.currentDate.getFullYear();
  }

  getCurrentRangeTasks() {
    return this.tasks.filter((task) => this.isTaskInCurrentRange(task));
  }

  normalizePriority(priority) {
    const parsed = parseInt(priority, 10);
    return [1, 2, 3].includes(parsed) ? parsed : 2;
  }

  normalizeRecurrence(recurrence) {
    return ["none", "daily", "weekdays", "weekly", "custom", "after-completion"].includes(recurrence) ? recurrence : "none";
  }

  parseSubtasks(value) {
    if (Array.isArray(value)) {
      return value
        .map((item) => typeof item === "string" ? { text: item.trim(), completed: false } : item)
        .filter((item) => item && typeof item.text === "string" && item.text.trim())
        .map((item) => ({ text: item.text.trim(), completed: Boolean(item.completed) }));
    }
    return String(value || "")
      .split(",")
      .map((text) => text.trim())
      .filter(Boolean)
      .map((text) => ({ text, completed: false }));
  }

  subtasksToText(subtasks) {
    return (subtasks || []).map((item) => item.text).join(", ");
  }

  getSelectedCustomDays(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return [];
    return [...container.querySelectorAll("input:checked")].map((input) => parseInt(input.value, 10));
  }

  setSelectedCustomDays(containerId, days = []) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const selected = new Set(this.normalizeCustomDays(days));
    container.querySelectorAll("input").forEach((input) => {
      input.checked = selected.has(parseInt(input.value, 10));
    });
  }

  toggleCustomDays(selectId, containerId) {
    const select = document.getElementById(selectId);
    const container = document.getElementById(containerId);
    if (!select || !container) return;
    const shouldShow = select.value === "custom";
    container.hidden = !shouldShow;
  }

  normalizeSettings(settings) {
    const safe = { ...this.settings };
    if (!settings || typeof settings !== "object") return safe;
    if (["dark", "midnight", "light"].includes(settings.theme)) safe.theme = settings.theme;
    if (["en", "cs"].includes(settings.language)) safe.language = settings.language;
    const retention = parseInt(settings.retentionDays, 10);
    safe.retentionDays = [0, 7, 14, 30, 60].includes(retention) ? retention : safe.retentionDays;
    safe.notifications = Boolean(settings.notifications);
    return safe;
  }

  normalizeTask(task, index = 0) {
    if (!task || typeof task !== "object" || typeof task.text !== "string") return null;
    const text = task.text.trim();
    if (!text) return null;
    const timestamp = task.timestamp && this.getDateKey(task.timestamp) ? new Date(task.timestamp).toISOString() : new Date().toISOString();
    const dueDate = /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate || "") ? task.dueDate : "";
    const completed = Boolean(task.completed);
    const completedAt = completed
      ? ((task.completedAt || task.timestamp) && this.getDateKey(task.completedAt || task.timestamp) ? new Date(task.completedAt || task.timestamp).toISOString() : timestamp)
      : null;
    const recurrence = this.normalizeRecurrence(task.recurrence);
    const generatedFor = this.getDateKey(task.generatedFor || dueDate || timestamp);

    return {
      id: Number.isFinite(Number(task.id)) ? Number(task.id) : Date.now() + index,
      text,
      priority: this.normalizePriority(task.priority),
      category: typeof task.category === "string" ? task.category : "",
      dueDate,
      reminderTime: /^\d{2}:\d{2}$/.test(task.reminderTime || "") ? task.reminderTime : "",
      recurrence,
      customDays: this.normalizeCustomDays(task.customDays),
      recurringGroupId: task.recurringGroupId || (recurrence !== "none" ? (Number.isFinite(Number(task.id)) ? Number(task.id) : Date.now() + index) : null),
      generatedFor,
      notes: typeof task.notes === "string" ? task.notes : "",
      subtasks: this.parseSubtasks(task.subtasks || []),
      isTopPick: Boolean(task.isTopPick),
      focusCompleted: Boolean(task.focusCompleted),
      remindedAt: this.getDateKey(task.remindedAt) ? task.remindedAt : "",
      timestamp,
      completed,
      completedAt,
      order: Number.isFinite(Number(task.order)) ? Number(task.order) : index,
    };
  }

  normalizeTasks(tasks) {
    const normalized = Array.isArray(tasks)
      ? tasks.map((task, index) => this.normalizeTask(task, index)).filter(Boolean)
      : [];
    this.reindexTasks(this.getSortedTasks(normalized));
    return normalized;
  }

  normalizeUIState(uiState) {
    const safe = { searchQuery: "", filter: "all", sortBy: "custom" };
    if (!uiState || typeof uiState !== "object") return safe;
    if (typeof uiState.searchQuery === "string") safe.searchQuery = uiState.searchQuery;
    if (["all", "active", "completed", "high", "medium", "low"].includes(uiState.filter)) safe.filter = uiState.filter;
    if (typeof uiState.sortBy === "string") safe.sortBy = uiState.sortBy;
    return safe;
  }

  normalizeTaskStats(taskStats) {
    if (!taskStats || typeof taskStats !== "object" || Array.isArray(taskStats)) return {};
    return Object.fromEntries(
      Object.entries(taskStats)
        .filter(([key, value]) => typeof key === "string" && Number.isFinite(Number(value)))
        .map(([key, value]) => [key, Number(value)])
    );
  }

  normalizeReviews(reviews) {
    if (!reviews || typeof reviews !== "object" || Array.isArray(reviews)) return {};
    return Object.fromEntries(
      Object.entries(reviews)
        .filter(([dateKey, value]) => /^\d{4}-\d{2}-\d{2}$/.test(dateKey) && (typeof value === "string" || (value && typeof value === "object")))
        .map(([dateKey, value]) => {
          if (typeof value === "string") return [dateKey, { note: value.slice(0, 1000), mood: "steady", wentWell: "", blocked: "" }];
          return [dateKey, {
            note: String(value.note || value.text || "").slice(0, 1000),
            mood: ["steady", "great", "tired", "stressed", "proud"].includes(value.mood) ? value.mood : "steady",
            wentWell: String(value.wentWell || "").slice(0, 1000),
            blocked: String(value.blocked || "").slice(0, 1000),
          }];
        })
    );
  }

  normalizeFocusSessions(sessions) {
    if (!Array.isArray(sessions)) return [];
    return sessions
      .filter((session) => session && this.getDateKey(session.completedAt))
      .map((session) => ({
        taskId: Number(session.taskId) || null,
        minutes: Math.max(0, Math.min(180, Number(session.minutes) || 0)),
        completedAt: new Date(session.completedAt).toISOString(),
      }))
      .slice(-250);
  }

  normalizeCustomDays(days) {
    if (!Array.isArray(days)) return [];
    return [...new Set(days.map((day) => parseInt(day, 10)).filter((day) => day >= 0 && day <= 6))].sort((a, b) => a - b);
  }

  shouldRecurOnDate(recurringTask, dateKey) {
    const recurrence = typeof recurringTask === "object" ? recurringTask.recurrence : recurringTask;
    const date = this.dateKeyToDate(dateKey);
    const day = date.getDay();
    if (recurrence === "daily") return true;
    if (recurrence === "weekdays") return day >= 1 && day <= 5;
    if (recurrence === "weekly") {
      const sourceKey = typeof recurringTask === "object" ? (recurringTask.generatedFor || this.getTaskDateKey(recurringTask)) : dateKey;
      return day === this.dateKeyToDate(sourceKey).getDay();
    }
    if (recurrence === "custom" && typeof recurringTask === "object") {
      return this.normalizeCustomDays(recurringTask.customDays).includes(day);
    }
    return false;
  }

  addDays(dateKey, days) {
    const date = this.dateKeyToDate(dateKey);
    date.setDate(date.getDate() + days);
    return this.getDateKey(date);
  }

  materializeRecurringTasks() {
    const today = this.getDateKey();
    const recurring = this.tasks.filter((task) => ["daily", "weekdays", "weekly", "custom"].includes(task.recurrence));
    const groups = new Map();
    recurring.forEach((task) => {
      const groupId = task.recurringGroupId || task.id;
      if (!groups.has(groupId)) groups.set(groupId, []);
      groups.get(groupId).push(task);
    });

    groups.forEach((items, groupId) => {
      const sorted = [...items].sort((a, b) => this.dateKeyToDate(a.generatedFor || this.getTaskDateKey(a)) - this.dateKeyToDate(b.generatedFor || this.getTaskDateKey(b)));
      const template = sorted[sorted.length - 1];
      let cursor = sorted[0].generatedFor || this.getTaskDateKey(sorted[0]) || today;
      const existingDates = new Set(sorted.map((task) => task.generatedFor || this.getTaskDateKey(task)));

      while (this.daysBetweenDateKeys(cursor, today) >= 0) {
        if (this.shouldRecurOnDate(template, cursor) && !existingDates.has(cursor)) {
          this.tasks.push(this.cloneRecurringTask(template, cursor, groupId));
          existingDates.add(cursor);
        }
        cursor = this.addDays(cursor, 1);
      }
    });

    this.saveData();
  }

  cloneRecurringTask(template, dateKey, groupId = template.recurringGroupId || template.id) {
    return {
      ...template,
      id: Date.now() + Math.floor(Math.random() * 100000),
      dueDate: dateKey,
      generatedFor: dateKey,
      recurringGroupId: groupId,
      completed: false,
      completedAt: null,
      isTopPick: false,
      focusCompleted: false,
      remindedAt: "",
      timestamp: new Date().toISOString(),
      subtasks: this.parseSubtasks(template.subtasks),
      customDays: this.normalizeCustomDays(template.customDays),
      order: this.tasks.length + 1,
    };
  }

  createAfterCompletionTask(task) {
    if (task.recurrence !== "after-completion") return;
    const nextDate = this.addDays(this.getDateKey(), 1);
    const groupId = task.recurringGroupId || task.id;
    const exists = this.tasks.some((item) =>
      item.recurringGroupId === groupId && (item.generatedFor || item.dueDate) === nextDate && !item.completed
    );
    if (!exists) this.tasks.push(this.cloneRecurringTask(task, nextDate, groupId));
  }

  // ──────────── TASK FILTERING ────────────
  getFilteredTasks() {
    let filtered = this.tasks;

    if (this.uiState.searchQuery) {
      const query = this.uiState.searchQuery.toLowerCase();
      filtered = filtered.filter((task) => {
        const haystack = [
          task.text,
          task.category,
          task.dueDate,
          task.notes,
          ...(task.subtasks || []).map((subtask) => subtask.text),
        ].filter(Boolean).join(" ").toLowerCase();
        return haystack.includes(query);
      });
    }

    if (this.uiState.filter !== "all") {
      filtered = filtered.filter((task) => {
        if (this.uiState.filter === "active") return !task.completed;
        if (this.uiState.filter === "completed") return task.completed;
        if (this.uiState.filter === "high") return task.priority === 1;
        if (this.uiState.filter === "medium") return task.priority === 2;
        if (this.uiState.filter === "low") return task.priority === 3;
        return true;
      });
    }

    filtered = filtered.filter((task) => this.isTaskInCurrentRange(task));

    return filtered;
  }

  getSortedTasks(tasks = this.getFilteredTasks()) {
    return [...tasks].sort((a, b) => {
      if (a.order !== b.order) return a.order - b.order;
      if (a.completed !== b.completed) return a.completed ? 1 : -1;
      if (a.isTopPick !== b.isTopPick) return a.isTopPick ? -1 : 1;
      if (a.priority !== b.priority) return a.priority - b.priority;
      return new Date(b.timestamp) - new Date(a.timestamp);
    });
  }

  // ──────────── RENDERING ────────────
  renderTasks() {
    const taskList = document.getElementById("taskList");
    if (!taskList) return;
    const filteredTasks = this.getFilteredTasks();
    this.updateDailyBrief();
    if (filteredTasks.length === 0) { this.showNoTasksMessage(); return; }
    taskList.innerHTML = "";
    this.getSortedTasks(filteredTasks).forEach((task) => taskList.appendChild(this.createTaskElement(task)));
  }

  createTaskElement(task) {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""} ${task.isTopPick ? "top-pick" : ""} priority-${task.priority}`;
    li.dataset.id = task.id;
    li.draggable = true;
    li.setAttribute("aria-grabbed", "false");

    // Category label
    const categoryBadge = task.category
      ? `<span class="category-badge">${this.escapeHtml(task.category)}</span>`
      : "";

    // Due date
    let dueDateHtml = "";
    if (task.dueDate) {
      const due = new Date(task.dueDate + "T00:00:00");
      const today = new Date(); today.setHours(0, 0, 0, 0);
      const diff = Math.ceil((due - today) / (1000 * 60 * 60 * 24));
      let dueClass = "due-date-chip";
      let dueLabel = due.toLocaleDateString(this.settings.language, { month: "short", day: "numeric" });
      if (!task.completed && diff < 0) { dueClass += " overdue"; dueLabel = `Overdue ${dueLabel}`; }
      else if (!task.completed && diff <= 2) { dueClass += " due-soon"; }
      dueDateHtml = `<span class="${dueClass}"><i class="fas fa-calendar-day"></i> ${dueLabel}</span>`;
    }
    const recurrenceLabels = { daily: "Daily", weekdays: "Weekdays", weekly: "Weekly", custom: "Custom", "after-completion": "After done" };
    const recurrenceBadge = task.recurrence && task.recurrence !== "none"
      ? `<span class="category-badge recurrence-badge"><i class="fas fa-repeat"></i> ${recurrenceLabels[task.recurrence]}</span>`
      : "";
    const reminderBadge = task.reminderTime
      ? `<span class="due-date-chip"><i class="fas fa-bell"></i> ${task.reminderTime}</span>`
      : "";
    const notesHtml = task.notes ? `<div class="task-notes-preview">${this.escapeHtml(task.notes)}</div>` : "";
    const subtasksHtml = task.subtasks && task.subtasks.length
      ? `<div class="subtask-list">${task.subtasks.map((subtask, index) => `
          <button type="button" class="subtask-checkbox ${subtask.completed ? "checked" : ""}" data-id="${task.id}" data-index="${index}" aria-pressed="${subtask.completed}">
            <i class="fas ${subtask.completed ? "fa-check-square" : "fa-square"}" aria-hidden="true"></i>
            <span>${this.escapeHtml(subtask.text)}</span>
          </button>
        `).join("")}</div>`
      : "";

    li.innerHTML = `
      <button type="button" class="task-drag-handle" aria-label="Drag to reorder task" title="Drag to reorder">
        <i class="fas fa-grip-vertical" aria-hidden="true"></i>
      </button>
      <div class="task-checkbox priority-${task.priority}" data-id="${task.id}" role="checkbox" aria-checked="${task.completed}" tabindex="0" aria-label="${task.completed ? "Mark as incomplete" : "Mark as complete"}">
        ${task.completed ? '<i class="fas fa-check"></i>' : ""}
      </div>
      <div class="task-details">
        <span class="task-text">${this.escapeHtml(task.text)}</span>
        <div class="task-meta-row">
          <span class="priority-dot" aria-hidden="true"></span>
          ${task.isTopPick ? '<span class="top-pick-badge"><i class="fas fa-star"></i> Top 3</span>' : ""}
          ${categoryBadge}
          ${dueDateHtml}
          ${reminderBadge}
          ${recurrenceBadge}
          <span class="task-meta">${this.formatDate(task.timestamp)}</span>
        </div>
        ${notesHtml}
        ${subtasksHtml}
      </div>
      <div class="task-actions">
        <button class="task-action-btn move-up-btn" data-id="${task.id}" aria-label="Move task up">
          <i class="fas fa-arrow-up" aria-hidden="true"></i>
        </button>
        <button class="task-action-btn move-down-btn" data-id="${task.id}" aria-label="Move task down">
          <i class="fas fa-arrow-down" aria-hidden="true"></i>
        </button>
        <button class="task-action-btn focus-btn" data-id="${task.id}" aria-label="Focus task">
          <i class="fas fa-bullseye" aria-hidden="true"></i>
        </button>
        <button class="task-action-btn edit-btn" data-id="${task.id}" aria-label="Edit task">
          <i class="fas fa-pen" aria-hidden="true"></i>
        </button>
        <button class="task-action-btn delete-btn" data-id="${task.id}" aria-label="Delete task">
          <i class="fas fa-trash" aria-hidden="true"></i>
        </button>
      </div>
    `;

    // Keyboard support for checkbox
    li.querySelector(".task-checkbox").addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); this.toggleTask(task.id); }
    });

    return li;
  }

  showNoTasksMessage() {
    const taskList = document.getElementById("taskList");
    if (taskList) {
      const texts = this.languageTexts[this.settings.language];
      taskList.innerHTML = `
        <li class="no-tasks-message" role="status">
          <div class="no-tasks-icon"><i class="fas fa-clipboard-list" aria-hidden="true"></i></div>
          <h3>${texts.noTasksTitle}</h3>
          <p>Choose a fast start, build from a template, or plan one important win for this date.</p>
          <div class="empty-action-grid" aria-label="Empty state actions">
            <button type="button" class="empty-action-btn" data-action="quick"><i class="fas fa-plus" aria-hidden="true"></i><span>Add quick task</span></button>
            <button type="button" class="empty-action-btn" data-action="template"><i class="fas fa-wand-magic-sparkles" aria-hidden="true"></i><span>Use template</span></button>
            <button type="button" class="empty-action-btn" data-action="plan"><i class="fas fa-sun" aria-hidden="true"></i><span>Plan today</span></button>
            <button type="button" class="empty-action-btn" data-action="import"><i class="fas fa-upload" aria-hidden="true"></i><span>Import tasks</span></button>
            <button type="button" class="empty-action-btn empty-action-primary" data-action="one-thing"><i class="fas fa-bullseye" aria-hidden="true"></i><span>Start with one important thing</span></button>
          </div>
          <div class="empty-actions" aria-label="Quick task templates">
            <button type="button" class="empty-template-btn" data-template="fitness"><i class="fas fa-dumbbell" aria-hidden="true"></i> Fitness</button>
            <button type="button" class="empty-template-btn" data-template="study"><i class="fas fa-book-open" aria-hidden="true"></i> Study</button>
            <button type="button" class="empty-template-btn" data-template="work"><i class="fas fa-briefcase" aria-hidden="true"></i> Work</button>
            <button type="button" class="empty-template-btn" data-template="reset"><i class="fas fa-broom" aria-hidden="true"></i> Reset</button>
          </div>
        </li>
      `;
    }
  }

  runEmptyAction(action) {
    if (action === "quick") {
      this.addTask("Quick task", 2, "personal", this.getDateKey(this.currentDate));
      return;
    }
    if (action === "template") {
      const details = document.querySelector(".task-options");
      const template = document.getElementById("taskTemplate");
      if (details) details.setAttribute("open", "true");
      if (template) template.focus();
      return;
    }
    if (action === "plan") {
      this.pickMorningTopThree();
      return;
    }
    if (action === "import") {
      const importBtn = document.getElementById("importDataBtn");
      if (importBtn) importBtn.click();
      return;
    }
    if (action === "one-thing") {
      const input = document.getElementById("taskInput");
      const priority = document.getElementById("prioritySelect");
      if (priority) priority.value = "1";
      if (input) {
        input.focus();
        input.placeholder = "What is the one thing that makes today a win?";
      }
    }
  }

  // ──────────── TASK CRUD ────────────
  addTask(text, priority, category = "", dueDate = "", options = {}) {
    if (!text) return;
    try {
      const plannedDate = dueDate || (this.currentView === "day" && !this.isToday(this.currentDate) ? this.getDateKey(this.currentDate) : "");
      const recurrence = this.normalizeRecurrence(options.recurrence);
      const selectedCustomDays = this.normalizeCustomDays(options.customDays);
      const fallbackCustomDay = this.dateKeyToDate(plannedDate || this.getDateKey()).getDay();
      const id = Date.now() + Math.floor(Math.random() * 1000);
      const task = {
        id,
        text,
        priority: this.normalizePriority(priority),
        category,
        dueDate: plannedDate,
        reminderTime: options.reminderTime || "",
        recurrence,
        customDays: recurrence === "custom" ? (selectedCustomDays.length ? selectedCustomDays : [fallbackCustomDay]) : [],
        recurringGroupId: recurrence !== "none" ? id : null,
        generatedFor: plannedDate || this.getDateKey(),
        notes: options.notes || "",
        subtasks: this.parseSubtasks(options.subtasks || []),
        isTopPick: false,
        focusCompleted: false,
        remindedAt: "",
        timestamp: new Date().toISOString(),
        completed: false,
        completedAt: null,
        order: this.tasks.length,
      };
      this.tasks.push(task);
      this.updateTaskStats(task, "add");
      this.saveData();
      this.renderTasks();
      this.updateStatsDisplay();
      if (!options.silent) this.showNotification(this.languageTexts[this.settings.language].taskAdded, "success");
    } catch (error) {
      console.error("Error adding task:", error);
      this.showNotification("Failed to add task", "danger");
    }
  }

  updateTaskStats(task, action) {
    if (action === "add") this.taskStats[task.text] = (this.taskStats[task.text] || 0) + 1;
  }

  toggleTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      const wasCompleted = task.completed;
      task.completed = !task.completed;
      task.completedAt = task.completed ? new Date().toISOString() : null;
      if (task.completed) { this.updateStreak(); this.fireConfetti(); }
      else this.recalculateStreak();
      if (task.completed) this.createAfterCompletionTask(task);
      this.saveData();
      this.renderTasks();
      this.updateStatsDisplay();
      if (!wasCompleted && task.completed) {
        this.playCompletionMicroAnimation();
        this.maybeOpenDayCompleteReview();
      }
    }
  }

  updateStreak() {
    const today = this.getDateKey();
    const previousStreak = this.streak;
    const previousLastCompletion = this.lastCompletionDate;
    this.recalculateStreak();
    this.saveData();

    if (this.lastCompletionDate !== today || previousLastCompletion === today) return;
    if (this.streak === 1 && previousStreak === 0) {
      this.showNotification("Streak started!", "success");
    } else if (this.streak === 7) {
      this.showNotification("7-day streak! Amazing!", "success");
    } else if (this.streak === 30) {
      this.showNotification("30-day streak! You're a master!", "success");
    } else if (this.streak % 10 === 0) {
      this.showNotification(`${this.streak}-day streak! Keep going!`, "success");
    } else {
      this.showNotification(`Streak: ${this.streak} days!`, "success");
    }
  }

  adjustStreakOnUncomplete() {
    this.recalculateStreak();
    this.saveData();
  }

  recalculateStreak() {
    const dates = [...new Set(this.tasks.map((task) => this.getCompletionDateKey(task)).filter(Boolean))]
      .sort((a, b) => this.dateKeyToDate(a) - this.dateKeyToDate(b));
    if (dates.length === 0) {
      this.streak = 0;
      this.lastCompletionDate = null;
      return;
    }

    const today = this.getDateKey();
    const latest = dates[dates.length - 1];
    this.lastCompletionDate = latest;
    if (this.daysBetweenDateKeys(latest, today) > 1) {
      this.streak = 0;
      return;
    }

    let streak = 1;
    let cur = latest;
    for (let i = dates.length - 2; i >= 0; i--) {
      const prev = dates[i];
      if (this.daysBetweenDateKeys(prev, cur) === 1) { streak++; cur = prev; }
      else break;
    }
    this.streak = streak;
  }

  deleteTask(id) {
    const task = this.tasks.find((t) => t.id === id);
    const wasCompleted = task?.completed;
    this.tasks = this.tasks.filter((t) => t.id !== id);
    if (wasCompleted) this.adjustStreakOnUncomplete();
    this.saveData();
    this.renderTasks();
    this.updateStatsDisplay();
    this.showNotification("Task deleted", "danger");
  }

  openEditModal(id) {
    const task = this.tasks.find((t) => t.id === id);
    if (!task) return;
    const editModal = document.getElementById("editModal");
    const editTaskInput = document.getElementById("editTaskInput");
    const editPrioritySelect = document.getElementById("editPrioritySelect");
    const editCategory = document.getElementById("editCategory");
    const editDueDate = document.getElementById("editDueDate");
    const editRecurrence = document.getElementById("editRecurrence");
    const editReminderTime = document.getElementById("editReminderTime");
    const editSubtasks = document.getElementById("editSubtasks");
    const editNotes = document.getElementById("editNotes");
    const saveEditBtn = document.getElementById("saveEditBtn");
    if (editModal && editTaskInput && editPrioritySelect && saveEditBtn) {
      editTaskInput.value = task.text;
      editPrioritySelect.value = task.priority;
      if (editCategory) editCategory.value = task.category || "";
      if (editDueDate) editDueDate.value = task.dueDate || "";
      if (editRecurrence) editRecurrence.value = task.recurrence || "none";
      this.setSelectedCustomDays("editCustomDays", task.customDays || []);
      this.toggleCustomDays("editRecurrence", "editCustomDays");
      if (editReminderTime) editReminderTime.value = task.reminderTime || "";
      if (editSubtasks) editSubtasks.value = this.subtasksToText(task.subtasks);
      if (editNotes) editNotes.value = task.notes || "";
      saveEditBtn.dataset.id = id;
      editModal.classList.add("active");
      editModal.removeAttribute("hidden");
      setTimeout(() => editTaskInput.focus(), 100);
    }
  }

  saveEditedTask(id, text, priority, category = "", dueDate = "", options = {}) {
    if (!text) return;
    const task = this.tasks.find((t) => t.id === id);
    if (task) {
      task.text = text;
      task.priority = this.normalizePriority(priority);
      task.category = category;
      task.dueDate = dueDate;
      task.reminderTime = options.reminderTime || "";
      task.recurrence = this.normalizeRecurrence(options.recurrence);
      const selectedCustomDays = this.normalizeCustomDays(options.customDays);
      task.customDays = task.recurrence === "custom" ? (selectedCustomDays.length ? selectedCustomDays : [this.getTaskDate(task).getDay()]) : [];
      task.recurringGroupId = task.recurrence !== "none" ? (task.recurringGroupId || task.id) : null;
      task.generatedFor = task.generatedFor || dueDate || this.getDateKey(task.timestamp);
      task.notes = options.notes || "";
      task.subtasks = this.parseSubtasks(options.subtasks || []);
      this.saveData();
      this.renderTasks();
      this.closeAllModals();
      this.showNotification(this.languageTexts[this.settings.language].taskUpdated, "success");
    }
  }

  completeAllTasks() {
    let completedAny = false;
    const now = new Date().toISOString();
    this.getFilteredTasks().forEach((task) => {
      if (!task.completed) {
        task.completed = true;
        task.completedAt = now;
        this.createAfterCompletionTask(task);
        completedAny = true;
      }
    });
    if (completedAny) {
      this.updateStreak();
      this.fireConfetti();
      this.saveData();
      this.renderTasks();
      this.updateStatsDisplay();
      this.playCompletionMicroAnimation();
      this.maybeOpenDayCompleteReview();
    }
  }

  clearCompletedTasks() {
    const completedVisibleIds = new Set(this.getFilteredTasks().filter((task) => task.completed).map((task) => task.id));
    const had = completedVisibleIds.size > 0;
    this.tasks = this.tasks.filter((task) => !completedVisibleIds.has(task.id));
    if (had) this.recalculateStreak();
    this.saveData();
    this.renderTasks();
    this.updateStatsDisplay();
    if (had) this.showNotification("Completed tasks cleared", "info");
  }

  playCompletionMicroAnimation() {
    document.body.classList.remove("task-completed-pulse");
    void document.body.offsetWidth;
    document.body.classList.add("task-completed-pulse");
    setTimeout(() => document.body.classList.remove("task-completed-pulse"), 900);
  }

  maybeOpenDayCompleteReview() {
    const today = this.getDateKey();
    const todayTasks = this.tasks.filter((task) => this.getTaskDateKey(task) === today);
    if (!todayTasks.length || todayTasks.some((task) => !task.completed)) return;
    if (this.lastDayCompleteShown === today) return;
    this.lastDayCompleteShown = today;
    this.saveData();
    this.openDayCompleteModal();
  }

  openDayCompleteModal() {
    const modal = document.getElementById("dayCompleteModal");
    if (!modal) return;
    const today = this.getDateKey();
    const completed = this.tasks.filter((task) => this.getCompletionDateKey(task) === today);
    const next = this.getNextMentalityLevel();
    const summary = document.getElementById("dayCompleteSummary");
    const score = document.getElementById("dayCompleteScore");
    const tasks = document.getElementById("dayCompleteTasks");
    const streak = document.getElementById("dayCompleteStreak");
    const nextLevel = document.getElementById("dayCompleteNext");
    const note = document.getElementById("dayCompleteNote");
    const todayReview = this.reviews[today] || {};
    if (summary) summary.textContent = `You completed ${completed.length} task${completed.length === 1 ? "" : "s"} today.`;
    if (score) score.textContent = `+${this.getDayXP(today)} XP earned today`;
    if (tasks) tasks.textContent = completed.length.toString();
    if (streak) streak.textContent = `${this.streak} day${this.streak === 1 ? "" : "s"}`;
    if (nextLevel) nextLevel.textContent = next ? `${Math.max(next.days - this.streak, 0)} days to ${next.name}` : "Max level";
    if (note) note.value = todayReview.note || "";
    modal.classList.add("active");
    modal.removeAttribute("hidden");
  }

  saveDayCompleteReflection() {
    const note = document.getElementById("dayCompleteNote");
    const today = this.getDateKey();
    const previous = this.reviews[today] || {};
    this.reviews[today] = {
      mood: previous.mood || "proud",
      wentWell: previous.wentWell || "",
      blocked: previous.blocked || "",
      note: note ? note.value.trim() : (previous.note || ""),
    };
    this.saveData();
    this.closeAllModals();
    this.showNotification("Reflection saved", "success");
  }

  toggleSubtask(taskId, index) {
    const task = this.tasks.find((item) => item.id === taskId);
    if (!task || !task.subtasks || !task.subtasks[index]) return;
    task.subtasks[index].completed = !task.subtasks[index].completed;
    this.saveData();
    this.renderTasks();
    this.updateStatsDisplay();
  }

  moveTask(id, direction) {
    const visible = this.getSortedTasks();
    const index = visible.findIndex((task) => task.id === id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= visible.length) return;
    const [task] = visible.splice(index, 1);
    visible.splice(target, 0, task);
    this.applyVisibleTaskOrder(visible);
    this.saveData();
    this.renderTasks();
  }

  reindexTasks(tasks) {
    tasks.forEach((task, index) => { task.order = index; });
  }

  applyVisibleTaskOrder(orderedVisible) {
    const visibleIds = new Set(orderedVisible.map((task) => task.id));
    const visibleQueue = [...orderedVisible];
    const merged = this.getSortedTasks(this.tasks).map((task) => (
      visibleIds.has(task.id) ? visibleQueue.shift() : task
    ));
    this.reindexTasks(merged);
  }

  reorderVisibleTask(draggedId, targetId, insertBefore = true) {
    if (!draggedId || !targetId || draggedId === targetId) return false;
    const visible = this.getSortedTasks();
    const draggedIndex = visible.findIndex((task) => task.id === draggedId);
    const targetIndex = visible.findIndex((task) => task.id === targetId);
    if (draggedIndex < 0 || targetIndex < 0) return false;

    const [dragged] = visible.splice(draggedIndex, 1);
    let insertIndex = targetIndex;
    if (draggedIndex < targetIndex) insertIndex -= 1;
    if (!insertBefore) insertIndex += 1;
    visible.splice(Math.max(0, insertIndex), 0, dragged);
    this.applyVisibleTaskOrder(visible);
    this.saveData();
    this.renderTasks();
    return true;
  }

  getTaskElementById(id) {
    return [...document.querySelectorAll(".task-item")].find((item) => parseInt(item.dataset.id) === id);
  }

  getDropInsertBefore(e, targetItem) {
    const rect = targetItem.getBoundingClientRect();
    return e.clientY < rect.top + rect.height / 2;
  }

  startTaskDragVisuals(item) {
    if (!item) return;
    this.clearTaskDragState();
    this.draggedTaskId = parseInt(item.dataset.id);
    item.classList.add("dragging");
    item.setAttribute("aria-grabbed", "true");
    const taskList = document.getElementById("taskList");
    if (taskList) taskList.classList.add("dragging-active");
  }

  clearTaskDragTarget() {
    document.querySelectorAll(".task-item.drag-over-before, .task-item.drag-over-after").forEach((item) => {
      item.classList.remove("drag-over-before", "drag-over-after");
    });
    this.dragTargetTaskId = null;
  }

  updateDragTarget(targetItem, insertBefore) {
    const targetId = parseInt(targetItem.dataset.id);
    if (!targetId || targetId === this.draggedTaskId) {
      this.clearTaskDragTarget();
      return;
    }
    this.clearTaskDragTarget();
    this.dragTargetTaskId = targetId;
    this.dragInsertBefore = insertBefore;
    targetItem.classList.add(insertBefore ? "drag-over-before" : "drag-over-after");
  }

  clearTaskDragState() {
    this.clearTaskDragTarget();
    document.querySelectorAll(".task-item.drag-ready, .task-item.dragging").forEach((item) => {
      item.classList.remove("drag-ready", "dragging");
      item.setAttribute("aria-grabbed", "false");
    });
    if (this.dragPreviewEl) {
      this.dragPreviewEl.remove();
      this.dragPreviewEl = null;
    }
    if (this.dragMoveFrame) {
      cancelAnimationFrame(this.dragMoveFrame);
      this.dragMoveFrame = null;
    }
    this.dragPreviewPoint = null;
    const taskList = document.getElementById("taskList");
    if (taskList) taskList.classList.remove("dragging-active");
    this.draggedTaskId = null;
    this.dragInsertBefore = true;
  }

  createTaskDragPreview(item, e) {
    if (!item) return;
    if (this.dragPreviewEl) this.dragPreviewEl.remove();
    const rect = item.getBoundingClientRect();
    const preview = item.cloneNode(true);
    preview.classList.remove("drag-ready", "dragging", "drag-over-before", "drag-over-after");
    preview.classList.add("task-drag-preview");
    preview.removeAttribute("draggable");
    preview.setAttribute("aria-hidden", "true");
    preview.style.width = `${rect.width}px`;
    preview.querySelectorAll("button, input, select, textarea, a").forEach((control) => control.setAttribute("tabindex", "-1"));
    document.body.appendChild(preview);
    this.dragPreviewEl = preview;
    this.updateTaskDragPreview(e);
  }

  updateTaskDragPreview(e) {
    if (!this.dragPreviewEl || !this.pointerDrag) return;
    const x = e.clientX - this.pointerDrag.offsetX;
    const y = e.clientY - this.pointerDrag.offsetY;
    this.dragPreviewPoint = { x, y };
    this.dragPreviewEl.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(0.45deg) scale(1.035)`;
  }

  queuePointerDragFrame() {
    if (this.dragMoveFrame) return;
    this.dragMoveFrame = requestAnimationFrame(() => {
      this.dragMoveFrame = null;
      if (!this.pointerDrag || !this.pointerDrag.active) return;
      const point = { clientX: this.pointerDrag.lastX, clientY: this.pointerDrag.lastY };
      this.updateTaskDragPreview(point);
      const targetItem = document.elementFromPoint(point.clientX, point.clientY)?.closest(".task-item");
      if (!targetItem) {
        this.clearTaskDragTarget();
        return;
      }
      this.updateDragTarget(targetItem, this.getDropInsertBefore(point, targetItem));
    });
  }

  handleDragStart(e) {
    const item = e.target.closest(".task-item");
    const startedOnHandle = e.target.closest(".task-drag-handle");
    const startedOnControl = e.target.closest("button, input, select, textarea, a, [role='checkbox']");
    if (!item || (startedOnControl && !startedOnHandle)) {
      e.preventDefault();
      return;
    }
    this.startTaskDragVisuals(item);
    e.dataTransfer.setData("text/plain", item.dataset.id);
    e.dataTransfer.effectAllowed = "move";
  }

  handleDragOver(e) {
    if (!this.draggedTaskId) return;
    const targetItem = e.target.closest(".task-item");
    if (!targetItem) {
      this.clearTaskDragTarget();
      return;
    }
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    this.updateDragTarget(targetItem, this.getDropInsertBefore(e, targetItem));
  }

  handleDrop(e) {
    const targetItem = e.target.closest(".task-item");
    e.preventDefault();
    const draggedId = this.draggedTaskId || parseInt(e.dataTransfer.getData("text/plain"));
    const targetId = this.dragTargetTaskId || (targetItem ? parseInt(targetItem.dataset.id) : null);
    this.reorderVisibleTask(draggedId, targetId, this.dragInsertBefore);
    this.clearTaskDragState();
  }

  handlePointerDragStart(e) {
    if (Number.isFinite(e.button) && e.button !== 0) return;
    const handle = e.target.closest(".task-drag-handle");
    const item = handle ? handle.closest(".task-item") : null;
    if (!item) return;
    e.preventDefault();
    const rect = item.getBoundingClientRect();
    item.classList.add("drag-ready");
    item.setAttribute("aria-grabbed", "true");
    this.pointerDrag = {
      draggedId: parseInt(item.dataset.id),
      startX: e.clientX,
      startY: e.clientY,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      active: false,
    };
  }

  handlePointerDragMove(e) {
    if (!this.pointerDrag) return;
    this.pointerDrag.lastX = e.clientX;
    this.pointerDrag.lastY = e.clientY;
    const movement = Math.hypot(e.clientX - this.pointerDrag.startX, e.clientY - this.pointerDrag.startY);
    if (!this.pointerDrag.active && movement < 6) return;
    if (!this.pointerDrag.active) {
      const item = this.getTaskElementById(this.pointerDrag.draggedId);
      this.startTaskDragVisuals(item);
      this.createTaskDragPreview(item, e);
      this.pointerDrag.active = true;
    }
    e.preventDefault();
    this.queuePointerDragFrame();
  }

  handlePointerDragEnd() {
    if (!this.pointerDrag) return;
    if (this.pointerDrag.active && this.dragTargetTaskId) {
      this.reorderVisibleTask(this.pointerDrag.draggedId, this.dragTargetTaskId, this.dragInsertBefore);
    }
    this.pointerDrag = null;
    this.clearTaskDragState();
  }

  pickMorningTopThree() {
    const candidates = this.getCurrentRangeTasks()
      .filter((task) => !task.completed)
      .sort((a, b) => a.priority - b.priority || a.order - b.order)
      .slice(0, 3);
    this.tasks.forEach((task) => {
      if (this.isTaskInCurrentRange(task)) task.isTopPick = false;
    });
    candidates.forEach((task) => { task.isTopPick = true; });
    this.saveData();
    this.renderTasks();
    this.updateStatsDisplay();
    this.showNotification(candidates.length ? "Top 3 picked for today" : "No active tasks to pick", "info");
  }

  setEnergyMode(mode) {
    this.energyMode = ["low", "normal", "high"].includes(mode) ? mode : "normal";
    this.saveData();
    this.updateEnergyModeUI();
    this.updateDailyBrief();
  }

  updateEnergyModeUI() {
    const suggestions = {
      low: ["Low energy", "Pick 1 important task. Keep everything else optional."],
      normal: ["Normal pace", "Pick your top 3 and keep the day realistic."],
      high: ["High energy", "Front-load hard tasks and use focus blocks."],
    };
    document.querySelectorAll(".energy-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.energy === this.energyMode);
      btn.setAttribute("aria-pressed", String(btn.dataset.energy === this.energyMode));
    });
    const suggestion = document.getElementById("energySuggestion");
    const advice = document.getElementById("energyAdvice");
    const [label, text] = suggestions[this.energyMode] || suggestions.normal;
    if (suggestion) suggestion.textContent = label;
    if (advice) advice.textContent = text;
  }

  openReviewModal() {
    const modal = document.getElementById("reviewModal");
    const input = document.getElementById("eveningReviewInput");
    const mood = document.getElementById("reviewMood");
    const wentWell = document.getElementById("reviewWentWell");
    const blocked = document.getElementById("reviewBlocked");
    if (!modal || !input) return;
    const review = this.reviews[this.getDateKey(this.currentDate)] || {};
    input.value = review.note || "";
    if (mood) mood.value = review.mood || "steady";
    if (wentWell) wentWell.value = review.wentWell || "";
    if (blocked) blocked.value = review.blocked || "";
    modal.classList.add("active");
    modal.removeAttribute("hidden");
    setTimeout(() => input.focus(), 100);
  }

  saveEveningReview() {
    const input = document.getElementById("eveningReviewInput");
    const mood = document.getElementById("reviewMood");
    const wentWell = document.getElementById("reviewWentWell");
    const blocked = document.getElementById("reviewBlocked");
    if (!input) return;
    const dateKey = this.getDateKey(this.currentDate);
    const review = {
      mood: mood ? mood.value : "steady",
      wentWell: wentWell ? wentWell.value.trim() : "",
      blocked: blocked ? blocked.value.trim() : "",
      note: input.value.trim(),
    };
    if (review.note || review.wentWell || review.blocked) this.reviews[dateKey] = review;
    else delete this.reviews[dateKey];
    this.saveData();
    this.closeAllModals();
    this.showNotification("Evening review saved", "success");
  }

  applyTaskTemplate(templateName) {
    const templates = {
      fitness: [
        ["Warm up and mobility", 2, "fitness"],
        ["Main workout", 1, "fitness"],
        ["Protein, water, and stretch", 2, "health"],
      ],
      study: [
        ["Review yesterday's notes", 2, "learning"],
        ["Deep study block", 1, "learning"],
        ["Write 5 bullet recap", 2, "learning"],
      ],
      work: [
        ["Choose sprint outcome", 1, "work"],
        ["90-minute deep work block", 1, "work"],
        ["Ship or summarize progress", 2, "work"],
      ],
      reset: [
        ["Clear workspace", 2, "personal"],
        ["Plan tomorrow's first task", 1, "personal"],
        ["Quick admin cleanup", 3, "personal"],
      ],
    };
    const tasks = templates[templateName] || [];
    tasks.forEach(([text, priority, category], index) => {
      this.addTask(text, priority, category, this.getDateKey(this.currentDate), {
        notes: templateName === "work" && index === 1 ? "Use Focus Mode for this." : "",
        silent: true,
      });
    });
    this.showNotification(`${tasks.length} template tasks added`, "success");
  }

  getNextFocusTask() {
    return this.getCurrentRangeTasks()
      .filter((task) => !task.completed)
      .sort((a, b) => {
        if (a.isTopPick !== b.isTopPick) return a.isTopPick ? -1 : 1;
        if (a.priority !== b.priority) return a.priority - b.priority;
        return a.order - b.order;
      })[0];
  }

  openFocusMode(id = null) {
    const task = id ? this.tasks.find((item) => item.id === id) : this.getNextFocusTask();
    if (!task) {
      this.showNotification("No active task to focus", "info");
      return;
    }
    this.activeTaskId = task.id;
    this.focusTimerSeconds = 25 * 60;
    this.pauseFocusTimer();
    const modal = document.getElementById("focusModal");
    const taskText = document.getElementById("focusTaskText");
    const notes = document.getElementById("focusTaskNotes");
    if (taskText) taskText.textContent = task.text;
    if (notes) notes.textContent = task.notes || "No notes. Just this one thing.";
    this.updateFocusTimerDisplay();
    if (modal) {
      modal.classList.add("active");
      modal.removeAttribute("hidden");
    }
  }

  updateFocusTimerDisplay() {
    const timer = document.getElementById("focusTimer");
    if (!timer) return;
    const minutes = String(Math.floor(this.focusTimerSeconds / 60)).padStart(2, "0");
    const seconds = String(this.focusTimerSeconds % 60).padStart(2, "0");
    timer.textContent = `${minutes}:${seconds}`;
  }

  startFocusTimer() {
    if (this.focusTimerInterval) return;
    this.focusTimerInterval = setInterval(() => {
      this.focusTimerSeconds = Math.max(0, this.focusTimerSeconds - 1);
      this.updateFocusTimerDisplay();
      if (this.focusTimerSeconds === 0) {
        this.pauseFocusTimer();
        this.showNotification("Focus block complete", "success");
      }
    }, 1000);
  }

  pauseFocusTimer() {
    if (this.focusTimerInterval) clearInterval(this.focusTimerInterval);
    this.focusTimerInterval = null;
  }

  completeFocusedTask() {
    const task = this.tasks.find((item) => item.id === this.activeTaskId);
    if (task) {
      task.focusCompleted = true;
      this.focusSessions.push({
        taskId: task.id,
        minutes: Math.max(1, Math.round((25 * 60 - this.focusTimerSeconds) / 60)),
        completedAt: new Date().toISOString(),
      });
      this.focusSessions = this.normalizeFocusSessions(this.focusSessions);
      this.closeAllModals();
      if (!task.completed) this.toggleTask(this.activeTaskId);
      else { this.saveData(); this.updateStatsDisplay(); }
      return;
    }
    this.closeAllModals();
  }

  // ──────────── DATE / VIEW ────────────
  navigateDate(direction) {
    if (this.currentView === "day") this.currentDate.setDate(this.currentDate.getDate() + direction);
    else if (this.currentView === "week") this.currentDate.setDate(this.currentDate.getDate() + direction * 7);
    else this.currentDate.setMonth(this.currentDate.getMonth() + direction);
    this.updateDateDisplay();
    this.renderTasks();
  }

  switchView(view) {
    this.currentView = view;
    document.querySelectorAll(".view-btn").forEach((btn) => { btn.classList.remove("active"); btn.setAttribute("aria-selected", "false"); });
    const activeBtn = document.getElementById(`${view}ViewBtn`);
    if (activeBtn) { activeBtn.classList.add("active"); activeBtn.setAttribute("aria-selected", "true"); }
    this.renderTasks();
    this.updateDateDisplay();
  }

  getStartOfWeek(date) {
    const start = new Date(date);
    const day = start.getDay();
    start.setDate(start.getDate() - day + (day === 0 ? -6 : 1));
    start.setHours(0, 0, 0, 0);
    return start;
  }

  getEndOfWeek(date) {
    const end = this.getStartOfWeek(date);
    end.setDate(end.getDate() + 6);
    end.setHours(23, 59, 59, 999);
    return end;
  }

  updateDateDisplay() {
    const dateDisplay = document.getElementById("currentDateDisplay");
    if (!dateDisplay) return;
    let text = "";
    if (this.currentView === "day") {
      text = this.isToday(this.currentDate) ? "Today" : this.currentDate.toLocaleDateString(this.settings.language, { weekday: "long", month: "long", day: "numeric" });
    } else if (this.currentView === "week") {
      const start = this.getStartOfWeek(this.currentDate);
      const end = this.getEndOfWeek(this.currentDate);
      text = `${start.toLocaleDateString(this.settings.language, { month: "short", day: "numeric" })} – ${end.toLocaleDateString(this.settings.language, { month: "short", day: "numeric" })}`;
    } else {
      text = this.currentDate.toLocaleDateString(this.settings.language, { month: "long", year: "numeric" });
    }
    dateDisplay.textContent = text;
  }

  isToday(date) {
    const today = new Date();
    return date.getDate() === today.getDate() && date.getMonth() === today.getMonth() && date.getFullYear() === today.getFullYear();
  }

  // ──────────── STATS DISPLAY ────────────
  updateStatsDisplay() {
    const streakCount = document.getElementById("streakCount");
    const tasksTodayCount = document.getElementById("tasksTodayCount");
    const dailyScore = document.getElementById("dailyScore");
    const mentalityLevel = document.getElementById("mentalityLevel");
    const mentalityProgressFill = document.getElementById("mentalityProgressFill");
    const mentalityProgressText = document.getElementById("mentalityProgressText");
    const mentalityNextText = document.getElementById("mentalityNextText");
    const mentalityNextLabel = document.getElementById("mentalityNextLabel");
    const progressBar = document.querySelector(".progress-bar");

    if (streakCount) streakCount.textContent = this.streak;
    if (tasksTodayCount) {
      const today = this.getDateKey();
      const todayTasks = this.tasks.filter((task) => this.getTaskDateKey(task) === today);
      tasksTodayCount.textContent = todayTasks.length;
      if (dailyScore) dailyScore.textContent = this.getDailyScore(today).score;
    }
    if (mentalityLevel && mentalityProgressFill && progressBar) {
      const current = this.getCurrentMentalityLevel();
      const next = this.getNextMentalityLevel();
      const progress = Math.min((this.streak / 90) * 100, 100);
      const daysToNext = next ? Math.max(next.days - this.streak, 0) : 0;
      mentalityLevel.textContent = current.name;
      mentalityProgressFill.style.width = `${progress}%`;
      progressBar.setAttribute("aria-valuenow", progress);
      if (mentalityProgressText) mentalityProgressText.textContent = `${this.streak} / 90 days`;
      if (mentalityNextText) {
        mentalityNextText.textContent = next
          ? `${daysToNext} day${daysToNext === 1 ? "" : "s"} to ${next.name}`
          : "Peak level unlocked";
      }
      if (mentalityNextLabel) mentalityNextLabel.textContent = next ? `${next.days}+ next` : "Max level";
    }
    if (document.getElementById("mentalityModal")?.classList.contains("active")) this.renderMentalityLevels();
    this.updateDailyBrief();
  }

  getCurrentMentalityLevel() {
    return [...this.mentalityLevelMeta].reverse().find((level) => this.streak >= level.days) || this.mentalityLevelMeta[0];
  }

  getNextMentalityLevel() {
    return this.mentalityLevelMeta.find((level) => this.streak < level.days) || null;
  }

  updateDailyBrief() {
    const briefText = document.getElementById("dailyBriefText");

    const rangeTasks = this.getCurrentRangeTasks();
    const activeTasks = rangeTasks.filter((task) => !task.completed);
    const completedCount = rangeTasks.length - activeTasks.length;
    const today = this.getDateKey();
    const overdueCount = this.tasks.filter((task) => !task.completed && task.dueDate && this.daysBetweenDateKeys(task.dueDate, today) > 0).length;
    const highPriorityCount = activeTasks.filter((task) => task.priority === 1).length;
    const topTask = activeTasks.sort((a, b) => a.priority - b.priority || a.order - b.order)[0];
    const isCzech = this.settings.language === "cs";
    const progress = rangeTasks.length ? Math.round((completedCount / rangeTasks.length) * 100) : 0;

    this.updateQueueExperience({
      rangeTasks,
      activeTasks,
      completedCount,
      progress,
      topTask,
    });

    if (!briefText) return;

    if (overdueCount > 0) {
      briefText.textContent = isCzech
        ? `${overdueCount} po termínu. Začni nejmenším úkolem, který odblokuje den.`
        : `${overdueCount} overdue. Start with the smallest task that unlocks the day.`;
    } else if (rangeTasks.length === 0) {
      briefText.textContent = isCzech
        ? "Čistý den. Přidej jeden úkol, který dnes opravdu posune věci dopředu."
        : "Clean slate. Add one task that would make today feel handled.";
    } else if (activeTasks.length === 0) {
      briefText.textContent = isCzech
        ? `Hotovo: ${completedCount}/${rangeTasks.length}. Dnes máš splněno.`
        : `All set: ${completedCount}/${rangeTasks.length} done. Today is handled.`;
    } else if (highPriorityCount > 0) {
      briefText.textContent = isCzech
        ? `${highPriorityCount} důležitý úkol čeká. Vyhraj první malý krok.`
        : `${highPriorityCount} high-priority task waiting. Win the first small step.`;
    } else {
      briefText.textContent = isCzech
        ? `${completedCount}/${rangeTasks.length} hotovo. Další: ${topTask.text}`
        : `${completedCount}/${rangeTasks.length} done. Next: ${topTask.text}`;
    }
  }

  updateQueueExperience({ rangeTasks, activeTasks, completedCount, progress, topTask }) {
    const queueScope = document.getElementById("queueScope");
    const queueTitle = document.getElementById("queueTitle");
    const queueCount = document.getElementById("queueCount");
    const queueProgressText = document.getElementById("queueProgressText");
    const queueProgressFill = document.getElementById("queueProgressFill");
    const dailyProgressLabel = document.getElementById("dailyProgressLabel");
    const dailyProgressFill = document.getElementById("dailyProgressFill");
    const dailyNextTaskText = document.getElementById("dailyNextTaskText");
    const dailyProgressCard = document.querySelector(".daily-progress-card");
    const dailyBrief = document.getElementById("dailyBrief");
    const isCzech = this.settings.language === "cs";
    const dailyState = progress >= 100 && rangeTasks.length ? "done" : progress > 0 ? "active" : "empty";
    const scopeText = {
      day: isCzech ? "Dnesni fronta" : "Today Queue",
      week: isCzech ? "Tydenni fronta" : "Week Queue",
      month: isCzech ? "Mesicni fronta" : "Month Queue",
    };

    if (queueScope) queueScope.textContent = scopeText[this.currentView] || scopeText.day;
    if (queueTitle) {
      queueTitle.textContent = activeTasks.length === 0 && rangeTasks.length > 0
        ? (isCzech ? "Den je hotovy" : "Day handled")
        : (isCzech ? "Ukoly pripraveny" : "Tasks ready");
    }
    if (queueCount) {
      queueCount.textContent = rangeTasks.length
        ? `${activeTasks.length} active / ${completedCount} done`
        : "No tasks yet";
    }
    if (queueProgressText) queueProgressText.textContent = `${progress}%`;
    if (queueProgressFill) queueProgressFill.style.width = `${progress}%`;
    if (dailyProgressLabel) dailyProgressLabel.textContent = `${progress}%`;
    if (dailyProgressFill) dailyProgressFill.style.width = `${progress}%`;
    if (dailyProgressCard) dailyProgressCard.dataset.state = dailyState;
    if (dailyBrief) dailyBrief.dataset.state = dailyState;
    if (dailyNextTaskText) {
      dailyNextTaskText.textContent = topTask
        ? topTask.text
        : (rangeTasks.length ? "Close the day with a short review" : "Add one meaningful task");
    }
  }

  getPriorityPoints(priority) {
    return priority === 1 ? 5 : priority === 2 ? 3 : 1;
  }

  getTaskXP(task) {
    const base = task.priority === 1 ? 15 : task.priority === 2 ? 10 : 5;
    return base + (task.isTopPick ? 5 : 0) + (task.focusCompleted ? 10 : 0);
  }

  getTotalXP() {
    return this.tasks
      .filter((task) => task.completed)
      .reduce((sum, task) => sum + this.getTaskXP(task), 0);
  }

  getDayXP(dateKey) {
    return this.tasks
      .filter((task) => this.getCompletionDateKey(task) === dateKey)
      .reduce((sum, task) => sum + this.getTaskXP(task), 0);
  }

  getDailyScore(dateKey) {
    const tasks = this.tasks.filter((task) => this.getTaskDateKey(task) === dateKey);
    const completed = tasks.filter((task) => task.completed);
    const score = completed.reduce((sum, task) => {
      const subtaskBonus = (task.subtasks || []).filter((subtask) => subtask.completed).length;
      return sum + this.getPriorityPoints(task.priority) + (task.isTopPick ? 2 : 0) + subtaskBonus;
    }, 0);
    const possible = tasks.reduce((sum, task) => sum + this.getPriorityPoints(task.priority) + (task.isTopPick ? 2 : 0) + (task.subtasks || []).length, 0);
    return { score, possible, completed: completed.length, total: tasks.length };
  }

  getWeeklyScore() {
    let total = 0;
    for (let i = 0; i < 7; i++) {
      total += this.getDailyScore(this.addDays(this.getDateKey(), -i)).score;
    }
    return total;
  }

  getWeeklyReviewItems() {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const dateKey = this.addDays(this.getDateKey(), -i);
      days.push({ dateKey, ...this.getDailyScore(dateKey) });
    }
    const best = [...days].sort((a, b) => b.score - a.score)[0];
    const today = this.getDateKey();
    const missed = this.tasks.filter((task) => !task.completed && task.dueDate && this.daysBetweenDateKeys(task.dueDate, today) > 0).length;
    const carryover = this.tasks.filter((task) => !task.completed && this.isTaskInCurrentRange(task)).length;
    const completedToday = this.tasks.some((task) => task.completed && this.getCompletionDateKey(task) === today);
    const reviewCount = Object.keys(this.reviews).filter((dateKey) => this.daysBetweenDateKeys(dateKey, today) <= 6).length;
    const bestLabel = best ? this.dateKeyToDate(best.dateKey).toLocaleDateString(this.settings.language, { weekday: "short", month: "short", day: "numeric" }) : "No data";
    return [
      `Best day: ${bestLabel} (${best ? best.score : 0} pts)`,
      `Missed tasks: ${missed}`,
      completedToday ? "Streak risk: safe today" : "Streak risk: complete one task today",
      `Next carryover: ${carryover} active task${carryover === 1 ? "" : "s"}`,
      `Reviews saved: ${reviewCount}/7`,
    ];
  }

  getWeeklyPerformance() {
    const days = [];
    const today = this.getDateKey();
    for (let i = 6; i >= 0; i--) {
      const dateKey = this.addDays(today, -i);
      days.push({ dateKey, ...this.getDailyScore(dateKey), xp: this.getDayXP(dateKey) });
    }
    const best = [...days].sort((a, b) => b.score - a.score)[0];
    const completed = days.reduce((sum, day) => sum + day.completed, 0);
    const missed = this.tasks.filter((task) => !task.completed && task.dueDate && this.daysBetweenDateKeys(task.dueDate, today) > 0).length;
    const average = days.length ? Math.round(days.reduce((sum, day) => sum + day.score, 0) / days.length) : 0;
    const categoryCounts = {};
    this.tasks
      .filter((task) => this.daysBetweenDateKeys(this.getTaskDateKey(task), today) <= 6)
      .forEach((task) => {
        const category = task.category || "Unsorted";
        categoryCounts[category] = (categoryCounts[category] || 0) + 1;
      });
    const topCategory = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "None";
    const focusMinutes = this.focusSessions
      .filter((session) => this.daysBetweenDateKeys(this.getDateKey(session.completedAt), today) <= 6)
      .reduce((sum, session) => sum + session.minutes, 0);
    return {
      bestLabel: best ? this.dateKeyToDate(best.dateKey).toLocaleDateString(this.settings.language, { weekday: "short", month: "short", day: "numeric" }) : "No data",
      bestScore: best ? best.score : 0,
      completed,
      missed,
      average,
      topCategory,
      focusMinutes,
      streakTrend: this.streak > 0 ? `${this.streak} day streak` : "Start today",
    };
  }

  // ──────────── STATISTICS PAGE ────────────
  updateStatisticsPage() {
    const totalTasks = document.getElementById("totalTasks");
    const completedTasks = document.getElementById("completedTasks");
    const completionRate = document.getElementById("completionRate");
    const topTasksList = document.getElementById("topTasksList");
    const weeklyScore = document.getElementById("weeklyScore");
    const weeklyReviewList = document.getElementById("weeklyReviewList");
    const xpValue = document.getElementById("xpValue");
    const bestDayValue = document.getElementById("bestDayValue");
    const completedMissedValue = document.getElementById("completedMissedValue");
    const averageScoreValue = document.getElementById("averageScoreValue");
    const topCategoryValue = document.getElementById("topCategoryValue");
    const focusTimeValue = document.getElementById("focusTimeValue");
    const streakTrendValue = document.getElementById("streakTrendValue");
    const weekly = this.getWeeklyPerformance();

    if (totalTasks) totalTasks.textContent = this.tasks.length;
    if (completedTasks) completedTasks.textContent = this.tasks.filter((t) => t.completed).length;
    if (completionRate) {
      const rate = this.tasks.length ? ((this.tasks.filter((t) => t.completed).length / this.tasks.length) * 100).toFixed(1) : 0;
      completionRate.textContent = `${rate}%`;
    }
    if (weeklyScore) weeklyScore.textContent = this.getWeeklyScore();
    if (xpValue) xpValue.textContent = this.getTotalXP();
    if (bestDayValue) bestDayValue.textContent = `${weekly.bestLabel} (${weekly.bestScore})`;
    if (completedMissedValue) completedMissedValue.textContent = `${weekly.completed} / ${weekly.missed}`;
    if (averageScoreValue) averageScoreValue.textContent = weekly.average;
    if (topCategoryValue) topCategoryValue.textContent = weekly.topCategory;
    if (focusTimeValue) focusTimeValue.textContent = `${weekly.focusMinutes}m`;
    if (streakTrendValue) streakTrendValue.textContent = weekly.streakTrend;
    if (weeklyReviewList) {
      weeklyReviewList.innerHTML = "";
      this.getWeeklyReviewItems().forEach((item) => {
        const row = document.createElement("div");
        row.className = "weekly-review-item";
        row.textContent = item;
        weeklyReviewList.appendChild(row);
      });
    }
    if (topTasksList) {
      topTasksList.innerHTML = "";
      const topTasks = Object.entries(this.taskStats).sort((a, b) => b[1] - a[1]).slice(0, 5);
      if (topTasks.length === 0) {
        topTasksList.innerHTML = `<p style="padding:20px 18px;color:var(--text-3);font-size:0.85rem;">No task data yet. Start completing tasks!</p>`;
      } else {
        topTasks.forEach(([task, count]) => {
          const li = document.createElement("li");
          li.className = "top-task-item";
          li.innerHTML = `<span class="top-task-name">${this.escapeHtml(task)}</span><span class="top-task-count">×${count}</span>`;
          topTasksList.appendChild(li);
        });
      }
    }
    this.renderCompletionChart();
  }

  renderCompletionChart() {
    const ctx = document.getElementById("completionChart");
    if (!ctx) return;
    if (this.completionChart) this.completionChart.destroy();

    const chartWrap = ctx.closest(".history-chart");
    if (typeof Chart !== "function") {
      if (chartWrap) chartWrap.dataset.empty = "Chart unavailable while offline";
      return;
    }
    if (chartWrap) delete chartWrap.dataset.empty;

    const isLight = this.settings.theme === "light";
    const isMidnight = this.settings.theme === "midnight";
    const gridColor = isLight ? "rgba(31,41,55,0.07)" : isMidnight ? "rgba(136,180,255,0.14)" : "rgba(210,225,255,0.08)";
    const tickColor = isLight ? "#4b5563" : isMidnight ? "#c9c7ff" : "#aab8cf";
    const chartColor = isLight ? "#4f67f6" : isMidnight ? "#4ea3ff" : "#7c8cff";
    const chartFill = isLight ? "rgba(79,103,246,0.12)" : isMidnight ? "rgba(217,70,239,0.16)" : "rgba(45,212,191,0.12)";
    const completionData = this.getCompletionHistory(7);

    this.completionChart = new Chart(ctx, {
      type: "line",
      data: {
        labels: completionData.labels,
        datasets: [{
          label: "Completed",
          data: completionData.values,
          borderColor: chartColor,
          backgroundColor: chartFill,
          tension: 0.4,
          fill: true,
          pointBackgroundColor: chartColor,
          pointBorderColor: isLight ? "#fff" : isMidnight ? "#08022b" : "#181828",
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: "index", intersect: false },
        scales: {
          y: {
            beginAtZero: true,
            ticks: { stepSize: 1, color: tickColor, font: { family: "'DM Mono', monospace", size: 11 } },
            grid: { color: gridColor },
            border: { color: "transparent" },
          },
          x: {
            ticks: { color: tickColor, font: { family: "'Outfit', sans-serif", size: 11 } },
            grid: { display: false },
            border: { color: "transparent" },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: isLight ? "#ffffff" : isMidnight ? "#171052" : "#151f2e",
            titleColor: isLight ? "#111827" : "#f5f8ff",
            bodyColor: isLight ? "#4b5563" : isMidnight ? "#c9c7ff" : "#aab8cf",
            borderColor: isLight ? "rgba(31,41,55,0.1)" : "rgba(210,225,255,0.12)",
            borderWidth: 1,
            padding: 10,
            titleFont: { family: "'Outfit', sans-serif", weight: "600" },
          },
        },
      },
    });
  }

  getCompletionHistory(days = 7) {
    const labels = [], values = [];
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      labels.push(date.toLocaleDateString(this.settings.language, { month: "short", day: "numeric" }));
      const dateKey = this.getDateKey(date);
      values.push(this.tasks.filter((task) => this.getCompletionDateKey(task) === dateKey).length);
    }
    return { labels, values };
  }

  // ──────────── UTILITIES ────────────
  updateInsightsPage() {
    this.renderPriorityHeatmap();
    this.renderAchievements();
    this.renderJournalPreview();
  }

  getHeatmapDays(count = 35) {
    const days = [];
    const today = this.getDateKey();
    for (let i = count - 1; i >= 0; i--) {
      const dateKey = this.addDays(today, -i);
      const dayTasks = this.tasks.filter((task) => this.getTaskDateKey(task) === dateKey || this.getCompletionDateKey(task) === dateKey);
      const score = dayTasks.reduce((sum, task) => sum + (task.completed ? this.getTaskXP(task) : this.getPriorityPoints(task.priority)), 0);
      days.push({ dateKey, score, completed: dayTasks.filter((task) => task.completed).length, total: dayTasks.length });
    }
    return days;
  }

  renderPriorityHeatmap() {
    const heatmap = document.getElementById("priorityHeatmap");
    if (!heatmap) return;
    const days = this.getHeatmapDays();
    const maxScore = Math.max(1, ...days.map((day) => day.score));
    heatmap.innerHTML = days.map((day) => {
      const date = this.dateKeyToDate(day.dateKey);
      const level = day.score === 0 ? 0 : Math.min(4, Math.ceil((day.score / maxScore) * 4));
      const label = `${date.toLocaleDateString(this.settings.language, { month: "short", day: "numeric" })}: ${day.completed}/${day.total} tasks, ${day.score} pts`;
      return `
        <button type="button" class="heatmap-day" data-level="${level}" title="${this.escapeHtml(label)}" aria-label="${this.escapeHtml(label)}">
          <span>${date.getDate()}</span>
        </button>
      `;
    }).join("");
    heatmap.querySelectorAll(".heatmap-day").forEach((button, index) => {
      button.addEventListener("click", () => {
        this.currentDate = this.dateKeyToDate(days[index].dateKey);
        this.currentView = "day";
        this.navigateByPage("homePage");
        this.updateDateDisplay();
        this.renderTasks();
      });
    });
  }

  getAchievements() {
    const completed = this.tasks.filter((task) => task.completed);
    const completedDates = [...new Set(completed.map((task) => this.getCompletionDateKey(task)).filter(Boolean))];
    const earlyStarter = completed.some((task) => new Date(task.completedAt || task.timestamp).getHours() < 9);
    const focusMinutes = this.focusSessions.reduce((sum, session) => sum + session.minutes, 0);
    const weekly = this.getWeeklyPerformance();
    return [
      { name: "First Task Done", icon: "fa-circle-check", unlocked: completed.length >= 1, detail: completed.length ? "Unlocked" : "Complete 1 task" },
      { name: "7 Day Streak", icon: "fa-fire", unlocked: this.streak >= 7, detail: `${Math.min(this.streak, 7)}/7 days` },
      { name: "100 Tasks Completed", icon: "fa-medal", unlocked: completed.length >= 100, detail: `${completed.length}/100 done` },
      { name: "Early Starter", icon: "fa-sun", unlocked: earlyStarter, detail: earlyStarter ? "Before 9 AM" : "Finish before 9 AM" },
      { name: "No Zero Days", icon: "fa-calendar-check", unlocked: completedDates.length >= 7, detail: `${Math.min(completedDates.length, 7)}/7 active days` },
      { name: "Focus Beast", icon: "fa-bullseye", unlocked: focusMinutes >= 120, detail: `${focusMinutes}/120 focus min` },
      { name: "Weekly Master", icon: "fa-trophy", unlocked: weekly.completed >= 20, detail: `${weekly.completed}/20 this week` },
    ];
  }

  renderAchievements() {
    const grid = document.getElementById("achievementGrid");
    if (!grid) return;
    grid.innerHTML = this.getAchievements().map((badge) => `
      <div class="achievement-badge ${badge.unlocked ? "unlocked" : "locked"}">
        <span><i class="fas ${badge.icon}" aria-hidden="true"></i></span>
        <strong>${this.escapeHtml(badge.name)}</strong>
        <small>${this.escapeHtml(badge.detail)}</small>
      </div>
    `).join("");
  }

  renderJournalPreview() {
    const preview = document.getElementById("journalPreview");
    if (!preview) return;
    const entries = Object.entries(this.reviews)
      .sort((a, b) => this.dateKeyToDate(b[0]) - this.dateKeyToDate(a[0]))
      .slice(0, 5);
    if (!entries.length) {
      preview.innerHTML = `<p>No reflections yet. Save an evening review to build your journal.</p>`;
      return;
    }
    preview.innerHTML = entries.map(([dateKey, review]) => `
      <div class="journal-entry">
        <span>${this.dateKeyToDate(dateKey).toLocaleDateString(this.settings.language, { month: "short", day: "numeric" })} - ${this.escapeHtml(review.mood || "steady")}</span>
        <strong>${this.escapeHtml(review.wentWell || review.note || "Review saved")}</strong>
        ${review.blocked ? `<small>Blocked: ${this.escapeHtml(review.blocked)}</small>` : ""}
      </div>
    `).join("");
  }

  escapeHtml(unsafe) {
    return unsafe.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString(this.settings.language, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  closeAllModals() {
    this.pauseFocusTimer();
    document.querySelectorAll(".modal").forEach((modal) => { modal.classList.remove("active"); modal.setAttribute("hidden", "true"); });
  }

  // ──────────── THEME & LANGUAGE ────────────
  applyTheme(theme) {
    const nextTheme = ["dark", "midnight", "light"].includes(theme) ? theme : "dark";
    document.documentElement.classList.add("theme-switching");
    document.documentElement.setAttribute("data-theme", nextTheme);
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    const themeColors = { dark: "#0a0f18", light: "#f4f7fb", midnight: "#08022b" };
    if (themeMeta) themeMeta.setAttribute("content", themeColors[nextTheme]);
    const themeSelect = document.getElementById("themeSelect");
    if (themeSelect) themeSelect.value = nextTheme;
    this.settings.theme = nextTheme;
    this.saveSettings();
    // Re-render chart if on stats page
    if (this.completionChart) this.renderCompletionChart();
    setTimeout(() => document.documentElement.classList.remove("theme-switching"), 520);
  }

  applyLanguage(lang) {
    const texts = this.languageTexts[lang];
    if (!texts) return;
    document.querySelectorAll("[data-lang]").forEach((el) => {
      const key = el.dataset.lang;
      if (texts[key]) el.textContent = texts[key];
    });
    const taskInput = document.getElementById("taskInput");
    if (taskInput) taskInput.placeholder = texts.addTaskPlaceholder;
    const searchInput = document.getElementById("taskSearch");
    if (searchInput) searchInput.placeholder = texts.taskSearchPlaceholder;
    const prioritySelect = document.getElementById("prioritySelect");
    if (prioritySelect) {
      prioritySelect.querySelector('option[value="1"]').textContent = texts.priority1;
      prioritySelect.querySelector('option[value="2"]').textContent = texts.priority2;
      prioritySelect.querySelector('option[value="3"]').textContent = texts.priority3;
    }
    const themeSelect = document.getElementById("themeSelect");
    if (themeSelect) {
      themeSelect.querySelector('option[value="dark"]').textContent = texts.darkTheme;
      themeSelect.querySelector('option[value="midnight"]').textContent = texts.midnightTheme;
      themeSelect.querySelector('option[value="light"]').textContent = texts.lightTheme;
    }
    const languageSelect = document.getElementById("languageSelect");
    if (languageSelect) {
      languageSelect.querySelector('option[value="en"]').textContent = texts.english;
      languageSelect.querySelector('option[value="cs"]').textContent = texts.czech;
    }
    const editPrioritySelect = document.getElementById("editPrioritySelect");
    if (editPrioritySelect) {
      editPrioritySelect.querySelector('option[value="1"]').textContent = texts.priority1;
      editPrioritySelect.querySelector('option[value="2"]').textContent = texts.priority2;
      editPrioritySelect.querySelector('option[value="3"]').textContent = texts.priority3;
    }
    const deleteModalMessage = document.getElementById("deleteModalMessage");
    if (deleteModalMessage) deleteModalMessage.textContent = texts.deleteMessage;
    const resetModalMessage = document.getElementById("resetModalMessage");
    if (resetModalMessage) resetModalMessage.textContent = texts.resetMessage;
    this.settings.language = lang;
    this.saveSettings();
    this.renderTasks();
    this.updateDateDisplay();
    this.updateCurrentTime();
    this.updateSidebarDate();
    this.updateDataUsageDisplay();
  }

  // ──────────── MODAL OPENERS ────────────
  openResetModal() {
    const resetModal = document.getElementById("resetModal");
    if (resetModal) { resetModal.classList.add("active"); resetModal.removeAttribute("hidden"); }
  }

  openMentalityModal() {
    const mentalityModal = document.getElementById("mentalityModal");
    if (!mentalityModal) return;
    this.renderMentalityLevels();
    mentalityModal.classList.add("active");
    mentalityModal.removeAttribute("hidden");
  }

  renderMentalityLevels() {
    const list = document.getElementById("mentalityLevelsList");
    const currentLabel = document.getElementById("mentalityModalCurrent");
    const summary = document.getElementById("mentalityModalSummary");
    const streak = document.getElementById("mentalityModalStreak");
    const current = this.getCurrentMentalityLevel();
    const next = this.getNextMentalityLevel();
    const daysToNext = next ? Math.max(next.days - this.streak, 0) : 0;

    if (currentLabel) currentLabel.textContent = current.name;
    if (streak) streak.textContent = this.streak.toString();
    if (summary) {
      summary.textContent = next
        ? `${daysToNext} day${daysToNext === 1 ? "" : "s"} until ${next.name}. Keep the streak alive.`
        : "You unlocked every level. Keep defending the streak.";
    }
    if (!list) return;

    list.innerHTML = this.mentalityLevelMeta.map((level, index) => {
      const status = this.streak >= level.days ? "complete" : (level.days === next?.days ? "current" : "locked");
      const remaining = Math.max(level.days - this.streak, 0);
      const progress = index === 0
        ? Math.min((this.streak / level.days) * 100, 100)
        : Math.min(Math.max((this.streak - this.mentalityLevelMeta[index - 1].days) / (level.days - this.mentalityLevelMeta[index - 1].days), 0) * 100, 100);
      const statusText = status === "complete" ? "Unlocked" : `${remaining} day${remaining === 1 ? "" : "s"} left`;
      return `
        <div class="level-item ${status}" data-tone="${level.tone}">
          <span class="level-badge">${level.days}+</span>
          <div class="level-info">
            <div class="level-row">
              <span class="level-name">${this.escapeHtml(level.name)}</span>
              <span class="level-status">${statusText}</span>
            </div>
            <span class="level-desc">${this.escapeHtml(level.desc)}</span>
            <span class="level-track"><span style="width: ${progress}%"></span></span>
          </div>
        </div>
      `;
    }).join("");
  }

  // ──────────── DATA MANAGEMENT ────────────
  async resetData() {
    try {
      this.tasks = [];
      this.streak = 0;
      this.lastCompletionDate = null;
      this.taskStats = {};
      this.reviews = {};
      this.energyMode = "normal";
      this.focusSessions = [];
      this.lastDayCompleteShown = "";
      this.settings = { theme: this.settings.theme, language: this.settings.language, retentionDays: 30, notifications: false };
      this.uiState = { searchQuery: "", filter: "all", sortBy: "custom" };
      this.saveData();
      this.saveSettings();
      this.applyUIState();
      this.loadSettingsForm();
      this.renderTasks();
      this.updateStatsDisplay();
      this.closeAllModals();
      this.showNotification(this.languageTexts[this.settings.language].allDataReset, "danger");
    } catch (error) {
      console.error("Error resetting data:", error);
      this.showNotification("Failed to reset data", "danger");
    }
  }

  cleanOldTasks() {
    const retentionDays = this.settings.retentionDays;
    if (retentionDays <= 0) return;
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - retentionDays);
    const before = this.tasks.length;
    this.tasks = this.tasks.filter((task) => this.getTaskDate(task) > cutoffDate);
    if (this.tasks.length !== before) { this.saveData(); this.renderTasks(); }
  }

  exportData() {
    try {
      const exportDate = new Date().toISOString();
      const data = { tasks: this.tasks, settings: this.settings, streak: this.streak, lastCompletionDate: this.lastCompletionDate, taskStats: this.taskStats, reviews: this.reviews, energyMode: this.energyMode, focusSessions: this.focusSessions, exportDate };
      const dataStr = JSON.stringify(data, null, 2);
      const link = document.createElement("a");
      link.setAttribute("href", "data:application/json;charset=utf-8," + encodeURIComponent(dataStr));
      link.setAttribute("download", `daily-task-manager-export-${new Date().toISOString().slice(0, 10)}.json`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      localStorage.setItem("lastExportDate", exportDate);
      this.updateDataUsageDisplay();
      this.showNotification("Data exported successfully!", "success");
    } catch (error) {
      console.error("Error exporting data:", error);
      this.showNotification("Failed to export data", "danger");
    }
  }

  exportCalendar() {
    const tasks = this.getFilteredTasks().filter((task) => task.dueDate);
    if (!tasks.length) {
      this.showNotification("No dated visible tasks to export", "info");
      return;
    }
    const escapeIcs = (value) => String(value || "").replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
    const formatDate = (dateKey) => dateKey.replace(/-/g, "");
    const formatDateTime = (dateKey, time) => `${dateKey.replace(/-/g, "")}T${time.replace(":", "")}00`;
    const now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
    const events = tasks.map((task) => {
      const uid = `${task.id}-${task.dueDate}@daily-task-manager`;
      const dtStart = task.reminderTime ? `DTSTART:${formatDateTime(task.dueDate, task.reminderTime)}` : `DTSTART;VALUE=DATE:${formatDate(task.dueDate)}`;
      const dtEnd = task.reminderTime ? "" : `DTEND;VALUE=DATE:${formatDate(this.addDays(task.dueDate, 1))}`;
      return [
        "BEGIN:VEVENT",
        `UID:${uid}`,
        `DTSTAMP:${now}`,
        dtStart,
        dtEnd,
        `SUMMARY:${escapeIcs(task.text)}`,
        task.notes ? `DESCRIPTION:${escapeIcs(task.notes)}` : "",
        "END:VEVENT",
      ].filter(Boolean).join("\r\n");
    });
    const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Daily Task Manager//EN", ...events, "END:VCALENDAR"].join("\r\n");
    const link = document.createElement("a");
    link.setAttribute("href", "data:text/calendar;charset=utf-8," + encodeURIComponent(ics));
    link.setAttribute("download", `daily-task-manager-${this.getDateKey()}.ics`);
    document.body.appendChild(link);
    link.click();
    link.remove();
    this.showNotification("Calendar file exported", "success");
  }

  setupReminderChecks() {
    this.checkReminders();
    this.reminderInterval = setInterval(() => this.checkReminders(), 60000);
  }

  checkReminders() {
    const now = new Date();
    const today = this.getDateKey(now);
    const currentTime = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    let reminded = false;
    this.tasks.forEach((task) => {
      if (task.completed || !task.reminderTime || this.getTaskDateKey(task) !== today || task.remindedAt === `${today} ${task.reminderTime}`) return;
      if (task.reminderTime <= currentTime) {
        const message = `Reminder: ${task.text}`;
        if (this.settings.notifications && "Notification" in window && Notification.permission === "granted") {
          new Notification("Daily Task Manager", { body: message });
        }
        this.showNotification(message, "info");
        task.remindedAt = `${today} ${task.reminderTime}`;
        reminded = true;
      }
    });
    if (reminded) this.saveData();
  }

  importData(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (!Array.isArray(data.tasks)) throw new Error("Invalid format");
        this.tasks = this.normalizeTasks(data.tasks);
        this.settings = this.normalizeSettings(data.settings);
        this.taskStats = this.normalizeTaskStats(data.taskStats);
        this.reviews = this.normalizeReviews(data.reviews);
        this.energyMode = ["low", "normal", "high"].includes(data.energyMode) ? data.energyMode : "normal";
        this.focusSessions = this.normalizeFocusSessions(data.focusSessions);
        this.uiState = this.normalizeUIState(data.uiState);
        this.lastCompletionDate = this.getDateKey(data.lastCompletionDate);
        this.recalculateStreak();
        this.saveData();
        this.saveSettings();
        this.applyUIState();
        this.applyTheme(this.settings.theme);
        this.applyLanguage(this.settings.language);
        this.loadSettingsForm();
        this.updateEnergyModeUI();
        this.renderTasks();
        this.updateStatsDisplay();
        this.showImportStatus("Data imported successfully!", "success");
      } catch (error) {
        console.error("Error importing data:", error);
        this.showImportStatus("Failed to import. Invalid file format.", "danger");
      }
    };
    reader.readAsText(file);
  }

  showImportStatus(message, type) {
    const importModal = document.getElementById("importModal");
    const importMessage = document.getElementById("importModalMessage");
    if (importModal && importMessage) {
      importMessage.textContent = message;
      importModal.classList.add("active");
      importModal.removeAttribute("hidden");
    }
  }

  showNotification(message, type = "info") {
    const notification = document.getElementById("custom-notification");
    const notificationMessage = document.getElementById("notification-message");
    if (notification && notificationMessage) {
      clearTimeout(this.notificationTimeout);
      clearTimeout(this.notificationHideTimeout);
      notificationMessage.textContent = message;
      notification.className = `toast show ${type}`;
      notification.removeAttribute("hidden");
      // Update icon
      const iconEl = notification.querySelector(".toast-icon");
      const icons = { success: "fa-circle-check", danger: "fa-circle-xmark", warning: "fa-triangle-exclamation", info: "fa-circle-info" };
      if (iconEl) iconEl.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i>`;
      this.notificationTimeout = setTimeout(() => {
        notification.classList.remove("show");
        this.notificationHideTimeout = setTimeout(() => notification.setAttribute("hidden", "true"), 300);
      }, 3000);
    }
  }

  updateCurrentTime() {
    const timeEls = [document.getElementById("currentTime"), document.getElementById("mobileCurrentTime")];
    const now = new Date();
    const timeStr = now.toLocaleTimeString(this.settings.language, { hour: "2-digit", minute: "2-digit" });
    timeEls.forEach((el) => { if (el) el.textContent = timeStr; });
  }

  toggleNotifications(enabled) {
    if (!enabled) {
      this.showNotification(this.languageTexts[this.settings.language].notificationsDisabled, "info");
      return;
    }

    if (!("Notification" in window)) {
      this.settings.notifications = false;
      this.saveSettings();
      const notificationsToggle = document.getElementById("notificationsToggle");
      if (notificationsToggle) {
        notificationsToggle.checked = false;
        notificationsToggle.setAttribute("aria-checked", "false");
      }
      this.showNotification("Notifications are not supported in this browser", "warning");
      return;
    }

    if (Notification.permission === "default") {
      Notification.requestPermission().then((permission) => {
        if (permission === "granted") {
          this.showNotification(this.languageTexts[this.settings.language].notificationsEnabled, "success");
        } else {
          this.settings.notifications = false;
          this.saveSettings();
          const notificationsToggle = document.getElementById("notificationsToggle");
          if (notificationsToggle) {
            notificationsToggle.checked = false;
            notificationsToggle.setAttribute("aria-checked", "false");
          }
          this.showNotification(this.languageTexts[this.settings.language].notificationsDisabled, "info");
        }
      });
    } else if (Notification.permission === "granted") {
      this.showNotification(this.languageTexts[this.settings.language].notificationsEnabled, "success");
    } else {
      this.settings.notifications = false;
      this.saveSettings();
      const notificationsToggle = document.getElementById("notificationsToggle");
      if (notificationsToggle) {
        notificationsToggle.checked = false;
        notificationsToggle.setAttribute("aria-checked", "false");
      }
      this.showNotification(this.languageTexts[this.settings.language].notificationsDisabled, "info");
    }
  }

  fireConfetti() {
    if (typeof confetti === "function") {
      confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 }, colors: ["#7c6af7", "#f59e0b", "#10b981", "#ef4444"] });
    }
  }

  destroy() {
    if (this.timeInterval) clearInterval(this.timeInterval);
    if (this.backupInterval) clearInterval(this.backupInterval);
    if (this.reminderInterval) clearInterval(this.reminderInterval);
    this.pauseFocusTimer();
    this.cleanupEventListeners();
  }
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  window.taskManager = new TaskManager();
});
