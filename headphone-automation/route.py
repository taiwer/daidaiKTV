import ctypes as c, sys, time, threading
def framework(name):
    return c.CDLL('/System/Library/Frameworks/'+name+'.framework/'+name)
ca, cf = framework('CoreAudio'), framework('CoreFoundation')
U,P,R = c.c_uint32,c.c_void_p,c.byref
def code(s): return int.from_bytes(s.encode(),'big')
def addr(key,scope='glob'): return (U*3)(code(key),code(scope),0)
get=ca.AudioObjectGetPropertyData
def read(d,key,t=U,scope='glob'):
    obj=t()
    size=U(c.sizeof(obj))
    if get(d,addr(key,scope),0,None,R(size),R(obj)): return None
    return obj.value
def size(d,key,scope='glob'):
    n=U()
    if ca.AudioObjectGetPropertyDataSize(d,addr(key,scope),0,None,R(n)): return 0
    return n.value
def name(d):
    p=read(d,'lnam',P)
    if not p: return ''
    buf=c.create_string_buffer(1024)
    cf.CFStringGetCString(P(p),buf,1024,0x08000100)
    cf.CFRelease(P(p))
    return buf.value.decode()
def devices():
    n=U(size(1,'dev#'))
    ids=(U*(n.value//4))()
    if not n.value or get(1,addr('dev#'),0,None,R(n),ids): raise RuntimeError('device list unavailable')
    return list(ids)[:n.value//4]
def bluetooth(ids):
    return {d for d in ids if read(d,'tran') in (code('blue'),code('blea')) and read(d,'livn')}
def restore(ids,dry=False):
    target=next((d for d in ids if read(d,'tran')==code('bltn') and size(d,'stm#','outp') and name(d) in ('外置耳机','External Headphones') and read(d,'livn')),None)
    for key in ('dOut','sOut'):
        current=read(1,key)
        if dry: print(key,current,'target',target)
        elif target and current!=target:
            result=ca.AudioObjectSetPropertyData(1,addr(key),0,None,4,R(U(target)))
            print(key,current,'->',target,'status',result,flush=True)
event=threading.Event()
@c.CFUNCTYPE(c.c_int,U,U,P,P)
def changed(*args):
    event.set()
    return 0
def main():
    if '--check' in sys.argv:
        ids=devices()
        print('Bluetooth',bluetooth(ids))
        restore(ids,True)
        return
    if ca.AudioObjectAddPropertyListener(1,addr('dev#'),changed,None): raise RuntimeError('listener failed')
    old=bluetooth(devices())
    until=0
    while True:
        active=time.monotonic()<until
        event.wait(0.35 if active else 5)
        event.clear()
        ids=devices()
        now=bluetooth(ids)
        if now-old:
            until=time.monotonic()+5
            print('Bluetooth connected',flush=True)
        old=now
        if now and time.monotonic()<until: restore(ids)
if __name__=='__main__': main()
