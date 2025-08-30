/**
 * @file main.js
 * The main process of the Electron application.
 * This file manages the application window, handles inter-process communication (IPC)
 * from the renderer process, and interacts with the file system for data persistence.
 */
const { app, BrowserWindow, ipcMain, Notification } = require('electron');
const path = require('path');
const fs = require('fs').promises;

// Define file paths for data persistence
const userDataPath = app.getPath('userData');
const tasksFilePath = path.join(userDataPath, 'tasks.json');
const settingsFilePath = path.join(userDataPath, 'settings.json');
const streakFilePath = path.join(userDataPath, 'streak.json');

/**
 * Ensures that data files exist on application startup.
 * If a file does not exist, it is created with default content.
 */
async function initializeDataFiles() {
  try {
    await fs.access(tasksFilePath);
  } catch {
    await fs.writeFile(tasksFilePath, '[]');
  }
  
  try {
    await fs.access(settingsFilePath);
  } catch {
    const defaultSettings = {
      theme: 'light',
      language: 'ENG',
      retentionDays: 7,
      notifications: false
    };
    await fs.writeFile(settingsFilePath, JSON.stringify(defaultSettings));
  }
  
  try {
    await fs.access(streakFilePath);
  } catch {
    await fs.writeFile(streakFilePath, '0');
  }
}

/**
 * Reads the tasks from the tasks.json file.
 * @returns {Array} An array of task objects. Returns an empty array if an error occurs.
 */
async function readTasks() {
  try {
    const data = await fs.readFile(tasksFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading tasks:', error);
    return [];
  }
}

/**
 * Writes the tasks to the tasks.json file.
 * @param {Array} tasks - The array of task objects to write.
 * @returns {boolean} True if the write was successful, false otherwise.
 */
async function writeTasks(tasks) {
  try {
    await fs.writeFile(tasksFilePath, JSON.stringify(tasks, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing tasks:', error);
    return false;
  }
}

/**
 * Reads the settings from the settings.json file.
 * @returns {Object} A settings object.
 */
async function readSettings() {
  try {
    const data = await fs.readFile(settingsFilePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading settings:', error);
    return null;
  }
}

/**
 * Writes the settings to the settings.json file.
 * @param {Object} settings - The settings object to write.
 * @returns {boolean} True if the write was successful, false otherwise.
 */
async function writeSettings(settings) {
  try {
    await fs.writeFile(settingsFilePath, JSON.stringify(settings, null, 2));
    return true;
  } catch (error) {
    console.error('Error writing settings:', error);
    return false;
  }
}

/**
 * Reads the streak count from the streak.json file.
 * @returns {number} The streak count.
 */
async function readStreak() {
  try {
    const data = await fs.readFile(streakFilePath, 'utf8');
    return parseInt(data, 10);
  } catch (error) {
    console.error('Error reading streak:', error);
    return 0;
  }
}

/**
 * Writes the streak count to the streak.json file.
 * @param {number} streak - The streak count to write.
 * @returns {boolean} True if the write was successful, false otherwise.
 */
async function writeStreak(streak) {
  try {
    await fs.writeFile(streakFilePath, String(streak));
    return true;
  } catch (error) {
    console.error('Error writing streak:', error);
    return false;
  }
}

/**
 * Creates the main application window.
 */
function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
    minWidth: 400,
    minHeight: 600,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  win.loadFile('index.html');
  // Optional: open DevTools for debugging
  // win.webContents.openDevTools();
}

// IPC Handlers: Listen for requests from the renderer process
// All communication from the frontend to the backend goes through here.

ipcMain.handle('read-tasks', async () => {
  const tasks = await readTasks();
  return { success: true, tasks };
});

ipcMain.handle('read-settings', async () => {
  const settings = await readSettings();
  return { success: true, settings };
});

ipcMain.handle('read-streak', async () => {
  const streak = await readStreak();
  return { success: true, streak };
});

ipcMain.handle('add-task', async (event, task) => {
  const tasks = await readTasks();
  const updatedTasks = [...tasks, task];
  const success = await writeTasks(updatedTasks);
  return { success, tasks: updatedTasks };
});

ipcMain.handle('edit-task', async (event, { taskId, newText, newPriority }) => {
  const tasks = await readTasks();
  const updatedTasks = tasks.map(t => {
    if (t.id === taskId) {
      return { ...t, text: newText, priority: newPriority };
    }
    return t;
  });
  const success = await writeTasks(updatedTasks);
  return { success, tasks: updatedTasks };
});

ipcMain.handle('toggle-task', async (event, taskId) => {
  const tasks = await readTasks();
  const updatedTasks = tasks.map(t => {
    if (t.id === taskId) {
      return { ...t, completed: !t.completed, completedDate: !t.completed ? new Date().toISOString() : null };
    }
    return t;
  });
  const success = await writeTasks(updatedTasks);
  return { success, tasks: updatedTasks };
});

ipcMain.handle('delete-task', async (event, taskId) => {
  const tasks = await readTasks();
  const filteredTasks = tasks.filter(t => t.id !== taskId);
  const success = await writeTasks(filteredTasks);
  return { success, tasks: filteredTasks };
});

ipcMain.handle('save-settings', async (event, settings) => {
  const success = await writeSettings(settings);
  return { success };
});

ipcMain.handle('save-streak', async (event, streak) => {
  const success = await writeStreak(streak);
  return { success };
});

ipcMain.handle('reset-data', async () => {
  try {
    const defaultSettings = {
      theme: 'light',
      language: 'ENG',
      retentionDays: 7,
      notifications: false
    };
    
    await Promise.all([
      fs.writeFile(tasksFilePath, '[]'),
      fs.writeFile(settingsFilePath, JSON.stringify(defaultSettings)),
      fs.writeFile(streakFilePath, '0')
    ]);
    
    return { success: true, tasks: [], settings: defaultSettings, streak: 0 };
  } catch (error) {
    console.error('Error resetting data:', error);
    return { success: false };
  }
});

ipcMain.handle('show-notification', async (event, { message, type }) => {
  if (Notification.isSupported()) {
    new Notification({
      title: 'ProTask Manager',
      body: message
    }).show();
  }
});

// Create the main window when the app is ready
app.whenReady().then(async () => {
  await initializeDataFiles();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

// Quit the app when all windows are closed (except on macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});