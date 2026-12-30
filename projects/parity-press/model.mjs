const valid=x=>Number.isInteger(x)&&Math.abs(x)<=10000
function line(rows){
const [x,y]=rows[0],second=rows.find(([a])=>x!==a)
if(!second)return
const a=(second[1]-y)/(second[0]-x),b=y-a*x
if(Number.isInteger(a)&&rows.every(([m,n])=>m*a+b===n))return {a,b}
}
export function solve(text,preview,language){
const pairs=text.trim().split('\n').map(l=>{
 const xy=l.split(/\s*(?:→|->|,)\s*/)
 if(xy.length!==2||xy.some(x=>!x.trim()||!valid(Number(x))))throw Error('Use whole number pairs from −10000 to 10000.')
 return xy.map(Number)})
const simple=line(pairs),evens=pairs.filter(([x])=>x%2===0),odds=pairs.filter(([x])=>x%2!==0)
const even=simple||(evens.length&&line(evens)),odd=simple||(odds.length&&line(odds))
if(!even||!odd)throw Error('Need a consistent line or two distinct examples for each parity.')
const samples=preview.split(',')
if(samples.some(x=>!x.trim()||!valid(+x)))throw Error('Preview up to ±10000.')
const values=samples.map(Number).map(x=>{const t=x%2?odd:even;return t.a*x+t.b})
const x=language==='PHP'?'$x':'x',fmt=({a,b})=>a+' * '+x+(b<0?' - '+(-b):' + '+b)
const a=fmt(even),b=fmt(odd),c=x+' % 2 == 0',ternary=simple?a:c+' ? '+a+' : '+b
const code={
Python:'def process_list(items):\n    return ['+(simple?a:a+' if '+c+' else '+b)+'\n            for x in items]',
JavaScript:'function process_list(items) {\n  return items.map(x => '+ternary+');\n}',
Ruby:'def process_list(items)\n  items.map { |x| '+ternary+' }\nend',
Lua:'function process_list(items)\n  local out = {}\n  for i,x in ipairs(items) do\n    out[i] = '+(simple?a:c+' and ('+a+') or ('+b+')')+'\n  end\n  return out\nend',
PHP:'function process_list($items) {\n  return array_map(fn($x) => '+ternary+', $items);\n}',
C:'#include <stdlib.h>\nlong long *process_list(const long long *items,\n    int n, int *out_len) {\n  *out_len = 0;\n  if (n <= 0) return NULL;\n  long long *out = calloc(n, sizeof(*out));\n  if (!out) return NULL;\n  for (int i=0; i<n; ++i) {\n    long long x = items[i];\n    out[i] = '+ternary+';\n  }\n  *out_len = n;\n  return out;\n}'
}[language]
return {title:simple?'One rule fits':'Separate even and odd rules',even,odd,code,values}
}
