import test from "node:test";
import assert from "node:assert/strict";
import { formatRupiah, splitEqually } from "./split.ts";

test("equal split distributes remainder exactly",()=>{assert.deepEqual(splitEqually(100,3),[34,33,33]);assert.equal(splitEqually(100,3).reduce((a,b)=>a+b,0),100)});
test("zero and one participant are supported",()=>{assert.deepEqual(splitEqually(0,2),[0,0]);assert.deepEqual(splitEqually(17,1),[17])});
test("large safe integer remains exact",()=>{const total=Number.MAX_SAFE_INTEGER;assert.equal(splitEqually(total,7).reduce((a,b)=>a+b,0),total)});
test("invalid totals and counts are rejected",()=>{assert.throws(()=>splitEqually(-1,2),RangeError);assert.throws(()=>splitEqually(1,0),RangeError);assert.throws(()=>splitEqually(Number.MAX_SAFE_INTEGER+1,2),RangeError)});
test("Rupiah uses Indonesian locale formatting",()=>{assert.match(formatRupiah(25000),/25\.000/) });
