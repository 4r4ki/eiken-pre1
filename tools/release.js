// リリース準備スクリプト: node tools/release.js
// js/version.js の APP_VERSION と CHANGES をもとに、
//  1. index.html の js/css 読みこみに ?v=バージョン をつける（ブラウザのキャッシュ対策）
//  2. CHANGELOG.md を作り直す
// そのあと、表示されるコマンドで commit・tag・push する。
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.join(__dirname, '..');

const ctx = {};
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'js/version.js'), 'utf8').replace(/^const (\w+)/gm, 'var $1'), ctx);
const { APP_VERSION: ver, CHANGES } = ctx;

if (!/^\d+\.\d+\.\d+$/.test(ver)) throw new Error('APP_VERSION の形がおかしい: ' + ver);
if (!CHANGES.length || CHANGES[0].v !== ver) throw new Error(`CHANGES の先頭（${CHANGES[0] && CHANGES[0].v}）が APP_VERSION（${ver}）と一致していません`);
const seen = new Set();
CHANGES.forEach(c => { if (seen.has(c.v)) throw new Error('バージョンが重複: ' + c.v); seen.add(c.v); });

// 1. index.html
const htmlPath = path.join(root, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');
html = html.replace(/(<script src="js\/[\w-]+\.js)(\?v=[\d.]+)?(">)/g, `$1?v=${ver}$3`);
fs.writeFileSync(htmlPath, html);

// 2. CHANGELOG.md
const md = ['# 更新履歴', '', 'このファイルは `js/version.js` から `node tools/release.js` で作られます。直接編集しないでください。', '']
  .concat(CHANGES.flatMap(c => [`## v${c.v}（${c.date}）`, '', ...c.items.map(i => `- ${i}`), '']))
  .join('\n');
fs.writeFileSync(path.join(root, 'CHANGELOG.md'), md);

console.log(`v${ver} の準備ができました。次のコマンドで公開します:\n`);
console.log(`  git add -A && git commit -m "Release v${ver}"`);
console.log(`  git tag -a v${ver} -m "v${ver}"`);
console.log(`  git push origin main --tags`);
