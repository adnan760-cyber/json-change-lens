const el=id=>document.getElementById(id);
const samples={"a": "{\n  \"region\": \"west\",\n  \"limits\": {\n    \"requests\": 120\n  },\n  \"beta\": true\n}", "b": "{\n  \"region\": \"west\",\n  \"limits\": {\n    \"requests\": 300\n  },\n  \"plan\": \"pro\"\n}"};
function refresh(){
  el('copy').textContent='Copy';
  el('stats').replaceChildren();
  el('error').textContent='';
  el('out').value='';
  try {
    const result=run(el('a').value,el('b').value,el('hide').checked);
    el('out').value=result.output;
    for(const [name,n] of result.stats){
      const item=document.createElement('span');
      const number=document.createElement('strong');
      number.textContent=n;
      item.append(name,number);
      el('stats').append(item);
    }
  } catch(err) {el('error').textContent=err.message;}
  el('save').disabled=el('copy').disabled=!el('out').value;
}
for(const id of Object.keys(samples)){
  const input=el('file'+id);
  el('open'+id).onclick=()=>input.click();
  input.onchange=async()=>{
    const file=input.files[0];
    if(!file) return;
    try{
      if(file.size>3000000) throw Error('Choose a UTF-8 file under 3 MB.');
      el(id).value=await file.text();
      refresh();
    }catch(err){el('error').textContent=err.message;}
    input.value='';
  };
}
document.querySelectorAll('textarea:not([readonly]),input:not([type=file])').forEach(field=>field.oninput=refresh);
el('reset').onclick=()=>{
  for(const [id,value] of Object.entries(samples)) el(id).value=value;
  document.querySelectorAll('.actions input').forEach(f=>{f.value=f.defaultValue; f.checked=f.defaultChecked;});
  refresh();
};
el('clear').onclick=()=>{
  for(const id of Object.keys(samples)) el(id).value='';
  refresh();
  el('error').textContent='';
};
el('copy').onclick=async()=>{
  try {await navigator.clipboard.writeText(el('out').value); el('copy').textContent='Copied';}
  catch {el('out').select();el('copy').textContent='Use Ctrl/Cmd+C';}
};
el('save').onclick=()=>{
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob([el('out').value],{type:'text/plain;charset=utf-8'}));
  link.download='json-change-lens.json';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),3000);
};
el('reset').click();
