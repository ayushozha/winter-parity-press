import test from "node:test"
import assert from "node:assert/strict"
import {solve} from './model.mjs'
test('unseen pairs and syntax variants',()=>{
for(const l of ['C','Python','PHP','Lua','Ruby','JavaScript']){
const r=solve('0,21\n1,3\n2,27\n3,9','-2,-1,4,5,6',l)
assert.deepEqual(r.values,[15,-3,33,15,39])
assert.match(r.code,/process_list/)
}
assert.throws(()=>solve('0,2\n0,3','2','Ruby'))
assert.equal(solve('0,1\n1,1','-2','Python').values[0],1)
})
