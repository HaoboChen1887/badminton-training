const fs = require('node:fs')
const assert = require('node:assert/strict')
const read = name => fs.readFileSync(name, 'utf8').replace(/\r\n/g, '\n')
const loadData = name => JSON.stringify(JSON.parse(read('data/' + name + '.json'))).replace(/</g, '\\u003c')

function insert(template, slot, content) {
  const marker = '/* ' + slot + ' */'
  assert.equal(template.split(marker).length, 2, 'Expected one slot for ' + slot)
  return template.replace(marker, () => content)
}

// Build one offline-friendly page. No requests to video providers until a link is opened.
const weekly = insert(read('src/weekly.js'), 'HOME', read('src/home.js'))
let js = insert(read('src/app.js'), 'WEEKLY', weekly)
for (const name of ['library', 'training', 'versions']) js = insert(js, name, loadData(name))
new Function(js)
const styled = insert(read('src/page.html'), 'STYLES', read('src/style.css'))
const html = insert(styled, 'APP', js)
fs.mkdirSync('docs', { recursive: true })
fs.writeFileSync('docs/index.html', html)
console.log('Built docs/index.html')
