from pathlib import Path
import zipfile
d=Path('fix')
for file in ['app/Gecko/browser/omni.ja','app/Gecko/omni.ja']:
 p=d/file;q=p.with_suffix('.tmp')
 names={'tavi.js','tavi.css','ContextMenuParent.sys.mjs','ContentPermissionPrompt.sys.mjs','WebRTCParent.sys.mjs'}
 with zipfile.ZipFile(p) as src,zipfile.ZipFile(q,'w') as dst:
  for n in src.namelist():
   name=n.rsplit('/',1)[-1]
   dst.writestr(n,(d/name).read_bytes() if name in names else src.read(n))
 q.replace(p)
