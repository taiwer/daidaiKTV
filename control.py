from pathlib import Path
import os,subprocess,sys,signal
os.chdir(Path(__file__).resolve().parent)
os.umask(0o077)
for name,cmd in [('web','runtime/node Netease-KTV-main/apps/server/dist/index.js'),('separator','runtime/env/bin/python -u Netease-KTV-main/separator/app.py')]:
    f=Path('logs',name+'.pid')
    if f.exists():
        pid=int(f.read_text())
        args=subprocess.run(['ps','-p',str(pid),'-o','command='],capture_output=True,text=True).stdout.strip()
        if args.endswith(cmd) or args.endswith(cmd.split(' ',1)[1]):
            if sys.argv[1]=='stop':
                os.kill(pid,signal.SIGTERM)
                f.unlink()
            continue
    if sys.argv[1]=='start':
        with open('logs/'+name+'.log','ab') as log:
            proc=subprocess.Popen(['/bin/zsh','service.sh',name],start_new_session=True,stdin=subprocess.DEVNULL,stdout=log,stderr=log)
            f.write_text(str(proc.pid))
