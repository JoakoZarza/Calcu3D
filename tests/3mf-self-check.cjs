const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('index.html', 'utf8');
const match = html.match(/function aggregate3MFMetadata\([\s\S]*?\n}\n/);
assert.ok(match, '3MF aggregation helper exists');
const context = {};
vm.runInNewContext(`${match[0]}; this.aggregate3MFMetadata=aggregate3MFMetadata`, context);
const parsed = context.aggregate3MFMetadata(
  [{key:'prediction',value:'3600'}, {key:'prediction',value:'1800'}],
  [{used_g:'10',type:'PLA',color:'#fff'}, {used_g:'5',type:'PLA',color:'#fff'}, {used_g:'3',type:'PETG',color:'#000'}]
);
assert.equal(parsed.seconds, 5400, 'plate predictions add');
assert.deepEqual(Array.from(parsed.weights), [15, 3], 'same filament is merged across plates');
assert.equal(parsed.filaments.length, 2, 'different filament colors/materials remain separate');
assert.match(html, /if \(lower\.endsWith\('\.3mf'\)\)/, '.gcode.3mf is accepted by the .3mf import path');
const metadataFn = html.match(/function applySlicerMetadataToCalc\([\s\S]*?\n}/)?.[0] || '';
assert.match(metadataFn, /\$\$\('#materialsList \[data-row="material"\]'\)/, 'metadata iterates material rows with the $$ selector helper');
assert.doesNotMatch(metadataFn, /(?<!\$)\$\('#materialsList \[data-row="material"\]'\)\.forEach/, 'metadata does not call forEach on a single selected element');
assert.match(html, /id="simplePieces"[^>]*value="1"/, 'Simple defaults to one piece per print run');
assert.match(html, /function applyHandyData\(\)[\s\S]*?timeBasis'\)\.value='plate'[\s\S]*?mat-basis',row\)\.value='plate'/, 'Handy totals use plate bases');
assert.match(html, /function applySlicerMetadataToCalc[\s\S]*?timeBasis'\)\.value = 'plate'/, 'slicer totals use plate time basis');
assert.match(html, /function syncSimpleQuantity[\s\S]*?mat-basis',row\)\.value='plate'/, 'copy count retains per-run pricing bases');
console.log('3MF metadata self-check passed');

// The single-element selector has no list methods; a list call on it throws at runtime.
assert.doesNotMatch(html, /(?<!\$)\$\('[^']*'\)\.(forEach|map|filter|reduce)\(/, 'list selectors use the list helper');
console.log('selector check passed');
