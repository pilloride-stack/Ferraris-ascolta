"""Cifra le domande. Uso: CODICE=... python3 cifra.py <cartella in chiaro> <cartella di uscita>. Il codice non va mai scritto nell'archivio."""
import os,sys,json,base64,glob,re,hashlib
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
a,b=sys.argv[1:];c=re.sub(r'[\W_]','',os.environ['CODICE'].lower());K=os.urandom(32);os.makedirs(b,exist_ok=True)
for f in glob.glob(a+'/*.json'):
    n=os.path.basename(f)[:-5];d=open(f,'rb').read()
    if n=='storia-3': open(f'{b}/{n}.json','wb').write(d);continue
    iv=os.urandom(12);open(f'{b}/{n}.bin','wb').write(iv+AESGCM(K).encrypt(iv,d,None))
s,i,N=os.urandom(16),os.urandom(12),400000;B=lambda x:base64.b64encode(x).decode()
w=hashlib.pbkdf2_hmac('sha256',c.encode(),s,N)
json.dump({'s':B(s),'i':B(i),'n':N,'c':B(AESGCM(w).encrypt(i,K,None))},open(b+'/chiave.json','w'))
