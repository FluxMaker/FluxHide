const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');

// Запросы к API идут из основного процесса: так нет проблем с CORS
ipcMain.handle('request', async (_e, method, url, headers, body) => {
  if (typeof url !== 'string' || !url.startsWith('https://api.anthropic.com/')) throw new Error('blocked');
  const r = await fetch(url, { method: method === 'GET' ? 'GET' : 'POST', headers, body: body || undefined });
  return { status: r.status, text: await r.text() };
});

function createWindow() {
  const win = new BrowserWindow({
    width: 1080, height: 800, minWidth: 420, title: 'FluxHide', autoHideMenuBar: true,
    webPreferences: { preload: path.join(__dirname, 'preload.js'), contextIsolation: true }
  });
  win.setMenuBarVisibility(false);
  win.webContents.setWindowOpenHandler(({ url }) => { shell.openExternal(url); return { action: 'deny' }; });
  win.loadFile(path.join(__dirname, '..', 'www', 'index.html'));
}
app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
