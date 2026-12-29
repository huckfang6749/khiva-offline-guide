"""把超過 0.9 秒的空白縮短為 0.7 秒。用法：python trim.py <wav...>"""
import soundfile as sf,numpy as np,sys
for f in sys.argv[1:]:
    x,sr=sf.read(f,dtype='int16');n=441
    q=[np.abs(x[k:k+n].astype(int)).max()<100 for k in range(0,len(x),n)]
    keep=np.ones(len(x),bool);k=0
    while k<len(q):
        j=k
        while j<len(q) and q[j]:j+=1
        if (j-k)*n>0.9*sr:keep[k*n+int(.35*sr):min(j*n,len(x))-int(.35*sr)]=False
        k=max(j,k+1)
    sf.write(f,x[keep],sr)
