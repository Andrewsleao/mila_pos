import * as path from 'path';
import { app, BrowserWindow } from 'electron';

function createWindow(): void {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
  });
  win.webContents.openDevTools();
  win.loadFile(path.join(__dirname, '..', 'index.html'));
}

app.on('ready', createWindow);
