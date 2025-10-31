const { contextBridge, ipcRenderer } = require('electron');

// 通过主进程读取文件
contextBridge.exposeInMainWorld('electronAPI', {
    getJarData: () => {
        return ipcRenderer.invoke('get-jar-data');
    }
});
