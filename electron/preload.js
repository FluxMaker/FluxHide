const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('fluxNative', {
  post: (url, headers, body) => ipcRenderer.invoke('post', url, headers, body)
});
