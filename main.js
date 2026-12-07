const {app,BrowserWindow,shell,Menu}=require('electron');const path=require('path');
if(!app.requestSingleInstanceLock())app.quit();
function createWindow(){
 const w=new BrowserWindow({width:1200,height:850,minWidth:900,minHeight:600,icon:path.join(__dirname,'build','icon.ico'),backgroundColor:'#1f1740',title:'Costo de Importación SIGE',webPreferences:{contextIsolation:true,sandbox:true}});
 Menu.setApplicationMenu(null);
 w.loadFile(path.join(__dirname,'app','index.html'));
 w.webContents.setWindowOpenHandler(({url})=>{if(/^https?:/.test(url))shell.openExternal(url);return{action:'deny'}});
}
app.whenReady().then(createWindow);
app.on('window-all-closed',()=>app.quit());
