const { app, BrowserWindow } = require('electron/main')

const createWindow = () => {
  const win = new BrowserWindow({
    width: 640,
    height: 480,
    autoHideMenuBar: true,
    resizable: false
  })

  win.loadFile('dist/tcsm/browser/index.html')
}

app.whenReady().then(() => {
  createWindow()
})
