// Telar: lectura de planillas en segundo plano.
// Leer un Excel o CSV grande lleva varios segundos; hacerlo acá (y no en la página) evita que la app quede
// congelada mientras tanto. Devuelve las filas de cada hoja; el resto (tipos de columna, gráficos) lo hace la página.
importScripts('vendor/xlsx.full.min.js');

// los CSV pueden venir en UTF-8 o en la codificación de Excel en Windows (misma regla que en index.html)
function decodeCsvBytes(u8){
  let txt;
  try{ txt = new TextDecoder('utf-8', {fatal:true}).decode(u8); }
  catch(e){ txt = new TextDecoder('windows-1252').decode(u8); }
  return txt.replace(/^﻿/, '');
}
// cuadro con años en la primera fila (series de contexto): misma regla que isWideYearSheet en index.html
function isWideYearSheet(wb){
  // solo hace falta la primera fila (con header:1 las filas vacías se conservan, así que es la misma que mira la página)
  const ws = wb.Sheets[wb.SheetNames[0]];
  if(!ws || !ws['!ref']) return false;
  const r = XLSX.utils.decode_range(ws['!ref']); r.e.r = r.s.r;
  const data = XLSX.utils.sheet_to_json(ws, {header:1, defval:null, range: XLSX.utils.encode_range(r)});
  if(!data.length) return false;
  const row0 = (data[0]||[]).slice(1);
  const numericYears = row0.filter(v=>typeof v==='number' && v>1800 && v<2200).length;
  return row0.length>3 && numericYears/row0.length > 0.7;
}

self.onmessage = e=>{
  const {id, buf, name} = e.data;
  try{
    const u8 = new Uint8Array(buf);
    const wb = /\.csv$/i.test(name) ? XLSX.read(decodeCsvBytes(u8), {type:'string', raw:true}) : XLSX.read(u8, {type:'array', cellDates:true});
    // las series de contexto son cuadros chicos con su propia lectura: las arma la página
    if(isWideYearSheet(wb)){ self.postMessage({id, wide:true}); return; }
    self.postMessage({id, stage:'filas'});
    const sheets = wb.SheetNames.map(sn=>({sn, rows: XLSX.utils.sheet_to_json(wb.Sheets[sn], {defval:null})}));
    self.postMessage({id, sheets});
  }catch(err){
    self.postMessage({id, error: (err && err.message) || String(err)});
  }
};
