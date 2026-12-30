const $=q=>document.querySelector(q)
import {solve} from './model.mjs'
const fields=["pairs","preview","language"]
let result
function esc(text){const t=document.createElement('span');t.textContent=String(text);return t.innerHTML}
function draw(){
 try{
 result=solve(...fields.map(id=>$('#'+id).value))
 $('#headline').textContent=result.title
 $('#output').innerHTML='<small>Predicted list</small><div>'+result.values.map(v=>'<b>'+v+'</b>').join('')+'</div><pre>'+esc(result.code)+'</pre>'
 $('#export').disabled=false
 }catch(e){$('#headline').textContent='Check the input';$('#output').textContent=e.message;$('#export').disabled=true}
}
for(const id of fields)$('#'+id).oninput=draw
$('#reset').onclick=()=>{
 for(const id of fields){const field=$('#'+id);field.value=field.tagName==='SELECT'?field.options[0].value:field.defaultValue}
 draw()
}
$('#change').onclick=()=>{$('#pairs').value='0 → 2\n1 → 4\n2 → 6\n3 → 8';draw()}
$('#export').onclick=()=>{
 const a=document.createElement('a');a.download='parity-press.json'
 a.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}))
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}
draw()
