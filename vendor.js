const fs=require('fs'),path=require('path');
const out=path.join(__dirname,'..','app','lib');fs.mkdirSync(out,{recursive:true});
[['jspdf/dist/jspdf.umd.min.js','jspdf.umd.min.js'],['jspdf-autotable/dist/jspdf.plugin.autotable.min.js','jspdf.plugin.autotable.min.js'],['xlsx/dist/xlsx.full.min.js','xlsx.full.min.js']]
.forEach(([a,b])=>fs.copyFileSync(path.join(__dirname,'..','node_modules',a),path.join(out,b)));
console.log('Bibliotecas copiadas a app/lib');
