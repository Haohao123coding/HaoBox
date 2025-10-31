const {app, BrowserWindow, ipcMain} = require("electron");
const path = require("path");
const fs = require("fs");

// IPC
ipcMain.handle('get-jar-data', async () => {
    try{
        const jarDataPath = path.join(__dirname, '/../json/jar/jarData.json');
        const jarData = JSON.parse(fs.readFileSync(jarDataPath, 'utf8'));
        return jarData;
    }catch(error){
        console.error('Error loading jar data:', error);
        return { jars: [] };
    }
});

function createWindow(){
    const preloadPath = path.join(__dirname, 'preload.js');
    const mainWindow = new BrowserWindow({
        width: 1200,
        height: 800,
        webPreferences: {
            nodeIntegration: false,
            contextIsolation: true,
            preload: preloadPath
        },
    });

    const indexPath = path.join(__dirname, 'index.html');
    mainWindow.loadFile(indexPath);
}

app.whenReady().then(createWindow);
