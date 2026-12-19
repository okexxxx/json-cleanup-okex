const fs = require('fs');
// Wrapper: main.ts generates the JSON-cleanup program source (dedup per id, sort numeric asc) and writes it to entry.txt
const prog = `const fs=require('fs');
let i='';
process.stdin.on('data',c=>i+=c);
process.stdin.on('end',()=>{
  try{
    const d=JSON.parse(i);
    if(!Array.isArray(d))throw new Error('array');
    const m=new Map();
    for(const x of d){
      if(x&&typeof x==='object'&&'id'in x&&!m.has(x.id))m.set(x.id,x);
    }
    const r=Array.from(m.values());
    r.sort((a,b)=>Number(a.id)-Number(b.id));
    process.stdout.write(JSON.stringify(r));
  }catch(e){process.exit(1);}
});`;
const out = fs.existsSync('/output') ? '/output/entry.txt' : './entry.txt';
fs.writeFileSync(out, prog);
console.log(`wrote ${prog.length} chars to ${out}`);
