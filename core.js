function compare(a,b,options={}) {
  const changes=[];
  function visit(x,y,path) {
    if(x===y) return;
    if(x!==null && y!==null && typeof x==='object' && typeof y==='object'
       && Array.isArray(x)===Array.isArray(y)) {
      const keys=[...new Set([...Object.keys(x),...Object.keys(y)])];
      if(!Array.isArray(x)) keys.sort();
      for(const key of keys) {
        const next=path+'/'+key.replaceAll('~','~0').replaceAll('/','~1');
        if(!Object.hasOwn(x,key)) changes.push({op:'added',path:next,after:y[key]});
        else if(!Object.hasOwn(y,key)) changes.push({op:'removed',path:next,before:x[key]});
        else visit(x[key],y[key],next);
      }
    } else changes.push({op:'changed',path,before:x,after:y});
  }
  visit(a,b,'');
  return options.hide ? changes.map(({op,path})=>({op,path})) : changes;
}
function run(left,right,hide) {
  const changes=compare(JSON.parse(left),JSON.parse(right),{hide});
  const count=op=>changes.filter(c=>c.op===op).length;
  return {stats:[['Added',count('added')],['Changed',count('changed')],['Removed',count('removed')]],
          output:JSON.stringify(changes,null,2)};
}
if(typeof module!=='undefined') module.exports={compare,run};
