"""Build atomic, content-addressed browser assets using Python's standard library."""
from pathlib import Path
import hashlib,json,subprocess
root=Path(__file__).resolve().parent.parent
dist=root/'dist'
subprocess.run(['npm', 'run', 'typecheck', '--silent'], cwd=root, check=True)
react_views = subprocess.check_output([
 str(root/'node_modules/.bin/esbuild'), 'web/client/views.tsx', '--bundle', '--minify',
 '--global-name=ReaderViews', '--define:process.env.NODE_ENV="production"',
], cwd=root, text=True)
application = subprocess.check_output([
 str(root/'node_modules/.bin/esbuild'), 'web/client/application.ts', '--target=es2020',
], cwd=root, text=True)
def bundle(names,kind):
 text=('\n;\n' if kind=='js' else '\n').join(((root/'worker/rules.mjs').read_text().split('export {')[0] if name=='rules' else application if name=='application' else (dist/name).read_text()) for name in names)+'\n'
 if kind=="js": text=react_views+"\n;\n"+text
 digest=hashlib.sha256(text.encode()).hexdigest()[:16]
 relative=f'build/site-{digest}.{kind}'
 (dist/'build').mkdir(exist_ok=True)
 (dist/relative).write_text(text)
 return relative
script=bundle(['rules','app.js','application','episodes.js','visual-assets.js','dialogue-data.js','identity.js','summer-content.js','reading-audio.js','reader.js','summer-branches.js','summer-sequels.js','story-continuations.js','extended-dialogue.js','wardrobe.js','summer-focus.js','cloud-profile.js','shop.js','library-home.js'],'js')
style=bundle(['corners.css','style.css','salon.css','reader.css','summer.css','library-home.css','boulevard.css'],'css')
index=(root/'web/index.template.html').read_text().replace('{{SCRIPT}}',script).replace('{{STYLE}}',style)
(dist/'index.html').write_text(index)
version=hashlib.sha256(index.encode()).hexdigest()[:16]
files=['./','./index.html','./'+script,'./'+style,'./assets/city.png','./assets/moon.png','./assets/summer.png','./assets/salon.png','./assets/audio/riviera.wav','./assets/audio/mercato.wav','./assets/audio/shore.wav']
files.extend('./'+path.relative_to(dist).as_posix() for path in sorted((dist/'assets/story-props').glob('*.webp')))
files.extend('./'+path.relative_to(dist).as_posix() for path in sorted((dist/'assets/full-length').glob('*.webp')))
files.extend('./'+path.relative_to(dist).as_posix() for path in sorted((dist/'assets/fitting').glob('*.webp')))
files.extend('./'+path.relative_to(dist).as_posix() for path in sorted((dist/'assets/traits').glob('*.svg')))
files.extend('./assets/ornaments/'+name+'.svg' for name in ['bookmark','pearl'])
files.append('./assets/fonts/great-vibes.ttf')
files.extend('./assets/ornaments/'+name for name in ['wine-velvet.webp','chantilly.webp','theatre-counter.webp','maiolica-border.svg'])
sw=(root/'web/sw.template.js').read_text().replace('__VERSION__',version).replace('__FILES__',json.dumps(files))
(dist/'sw.js').write_text(sw)
print(f'Built {version}: {script}, {style}')
