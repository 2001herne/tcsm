var _a = require('electron/main'), app = _a.app, BrowserWindow = _a.BrowserWindow;
var createWindow = function () {
    var win = new BrowserWindow({
        width: 640,
        height: 480,
        autoHideMenuBar: true,
        resizable: false
    });
    win.loadFile('dist/tcsm/browser/index.html');
};
app.whenReady().then(function () {
    createWindow();
});
