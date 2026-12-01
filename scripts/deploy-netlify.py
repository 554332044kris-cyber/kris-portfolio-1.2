"""Upload allowlisted site files to the existing Netlify site; never print credentials."""
import argparse, hashlib, json, urllib.request, urllib.error, urllib.parse
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
ROOT = Path(__file__).resolve().parents[1]
SITE = '6c3965f7-c068-404b-aadd-ad2ab9ca54a9'
parser=argparse.ArgumentParser();parser.add_argument('--production',action='store_true');args=parser.parse_args()
config=json.loads((Path.home()/'Library/Preferences/netlify/config.json').read_text())
user=config['users'][config['userId']]
token=user['auth']['token'] if isinstance(user['auth'], dict) else user['auth']
def request(method, endpoint, payload=None, binary=False):
    body=payload if binary else (json.dumps(payload).encode() if payload is not None else None)
    req=urllib.request.Request('https://api.netlify.com/api/v1'+endpoint,data=body,method=method,headers={'Authorization':'Bearer '+token,'Content-Type':'application/octet-stream' if binary else 'application/json','User-Agent':'Kris-site-upgrade/1.0'})
    try:
        with urllib.request.urlopen(req,timeout=60) as response:
            raw=response.read();return json.loads(raw) if raw else {}
    except urllib.error.HTTPError as e:
        # Do not expose request headers or a credential-bearing traceback.
        raise RuntimeError(f'Netlify returned HTTP {e.code} for {method} {endpoint}') from None
site=request('GET','/sites/'+SITE)
assert site['id']==SITE and site['name']=='kris-yuan', 'Unexpected target site'
files={}
lookup={}
for file in sorted((ROOT/'site-dist').rglob('*')):
    if not file.is_file():continue
    key='/'+file.relative_to(ROOT/'site-dist').as_posix();digest=hashlib.sha1(file.read_bytes()).hexdigest();files[key]=digest;lookup[digest]=(key,file)
created=request('POST','/sites/'+SITE+'/deploys',{'files':files,'draft':not args.production,'title':'KRIS personal brand and commercial services — 2026-12-01'})
deploy_id=created['id']
result={k:created.get(k) for k in ['id','site_id','state','deploy_ssl_url','ssl_url','context']};result['production']=args.production
(ROOT/'review'/('production-deploy.json' if args.production else 'preview-deploy.json')).write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n')
print(json.dumps(result),flush=True)
required=created.get('required',[])
def upload(digest):
    key,file=lookup[digest]
    request('PUT','/deploys/'+deploy_id+'/files'+urllib.parse.quote(key,safe='/'),file.read_bytes(),True)
with ThreadPoolExecutor(max_workers=4) as pool:list(pool.map(upload,required))
print(json.dumps({'id':deploy_id,'uploaded_files':len(required),'total_files':len(files)}),flush=True)
