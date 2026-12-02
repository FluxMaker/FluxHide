const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('fluxNative', {
  request: (method, url, headers, body) => ipcRenderer.invoke('request', method, url, headers, body)
});
