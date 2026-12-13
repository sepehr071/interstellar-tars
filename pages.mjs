import {copyFileSync,readFileSync,writeFileSync} from 'node:fs'
import assert from 'node:assert/strict'

const html=readFileSync('index.html','utf8')
const audio=html.match(/<audio[^>]+src="([^"]+\.mp3)"/)[1]
for(const file of ['index.html','style.css','display.woff2','mono.woff2',audio,
  'Credits.txt','Barlow-LICENSE.txt','Plex-LICENSE.txt','Three-LICENSE.txt']){
  copyFileSync(file,'dist/'+file)
}
writeFileSync('dist/.nojekyll','')
assert.match(html,/<audio[^>]+preload="none"/)
assert.doesNotMatch(readFileSync('dist/game.js','utf8'),/data:image\/(jpeg|webp);base64,/)
