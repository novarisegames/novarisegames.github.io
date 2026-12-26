# Graba un reto de CRONOMAPA (9:16, 1080x1920) con gancho, cuenta atrás y resultado.
# uso: python3 rec.py "Antiguo Egipto" "¿Dónde están las <b>pirámides</b> de Guiza?" "¡En Egipto!" out.mp4
import sys,base64,time,os,subprocess,json,shutil
from playwright.sync_api import sync_playwright
ERA,HOOK,RES,OUT=sys.argv[1:5]
W,H=390,693; DSF=1080/390
FR='/tmp/frames'; shutil.rmtree(FR,ignore_errors=True); os.makedirs(FR)
CSS="""#mf,#clk{display:none!important}
#ov{position:fixed;left:0;right:0;top:0;bottom:0;pointer-events:none;z-index:99;font-family:Nunito,'Trebuchet MS',sans-serif}
#hk{position:absolute;top:30px;left:16px;right:16px;text-align:center;transition:opacity .3s}
#hk .pill{display:inline-block;background:#ffd23f;color:#2a1a00;font-weight:900;font-size:14px;letter-spacing:.06em;padding:3px 12px;border-radius:99px;margin-bottom:6px}
#hk .box{background:rgba(25,20,60,.82);color:#fff;font-weight:900;font-size:23px;line-height:1.2;padding:10px 14px;border-radius:14px;box-shadow:0 6px 20px rgba(0,0,0,.35)}
#hk b{color:#ffd23f}
#cd{position:absolute;left:50%;top:42%;width:150px;height:150px;margin-left:-75px;border-radius:50%;background:rgba(90,50,220,.92);border:6px solid #ffd23f;box-shadow:0 12px 40px rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;font-size:96px;font-weight:900;color:#fff;opacity:0}
#bt{position:absolute;bottom:14px;left:0;right:0;text-align:center}
#bt span{background:rgba(20,16,40,.85);color:#fff;font-weight:800;font-size:13px;padding:6px 12px;border-radius:99px}
"""
with sync_playwright() as pw:
    b=pw.chromium.launch(args=['--autoplay-policy=no-user-gesture-required'])
    ctx=b.new_context(viewport={'width':W,'height':H},device_scale_factor=DSF)
    pg=ctx.new_page(); pg.goto('http://localhost:8765/cronomapa/jugar/'); pg.wait_for_timeout(1500)
    pg.add_style_tag(content=CSS)
    pg.evaluate("""([hook])=>{const o=document.createElement('div');o.id='ov';o.innerHTML=`<div id='hk'><div class='pill'>RETO</div><div class='box'>${hook}</div></div><div id='cd'></div><div id='bt'><span>🧭 CRONOMAPA · Gratis · 6 a 12 años</span></div>`;document.body.appendChild(o)}""",[HOOK])
    cdp=ctx.new_cdp_session(pg); frames=[]
    def onf(p):
        frames.append((p['metadata']['timestamp'],p['data'])); cdp.send('Page.screencastFrameAck',{'sessionId':p['sessionId']})
    cdp.on('Page.screencastFrame',onf)
    cdp.send('Page.startScreencast',{'format':'jpeg','quality':88,'maxWidth':1080,'maxHeight':1920,'everyNthFrame':1})
    t0=time.time()
    def wait(ms): pg.wait_for_timeout(ms)
    pg.evaluate("([era])=>{NP=1;HARD=false;EASY=false;AUTO=false;DAILY=false;LG='es';drawBase();MI.length=0;MI.push(loc(ALL.find(m=>m.t==era)));i=0;p=0;S[0]=S[1]=0;score=0;mission()}",[ERA])
    wait(3400)   # viaje + tarjeta
    # desplazar hasta el mapa y centrarlo en el destino
    m=pg.evaluate("([era])=>{const m=MI[0];return {la:m.la,lo:m.lo,pl:m.pl}}",[ERA])
    pg.evaluate("""([lo])=>{const w=document.getElementById('mw'),c=document.getElementById('mp');const tgt=(lo+180)/360*c.offsetWidth-w.clientWidth/2;const s0=w.scrollLeft,el=document.scrollingElement,y0=el.scrollTop,r=w.getBoundingClientRect(),y1=y0+r.top-130;const t0=performance.now();function st(t){const k=Math.min(1,(t-t0)/1100),e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;el.scrollTop=y0+(y1-y0)*e;w.scrollLeft=s0+(tgt-s0)*e;if(k<1)requestAnimationFrame(st)}requestAnimationFrame(st)}""",[m['lo']])
    wait(1300)
    for n in ['3','2','1']:
        pg.evaluate("([n])=>{const c=document.getElementById('cd');c.textContent=n;c.animate([{opacity:0,transform:'scale(1.5)'},{opacity:1,transform:'scale(1)',offset:.25},{opacity:1,transform:'scale(1)',offset:.8},{opacity:0,transform:'scale(.85)'}],{duration:950,fill:'forwards'})}",[n])
        wait(1000)
    # tocar el lugar correcto
    xy=pg.evaluate("([la,lo])=>{const r=document.getElementById('mp').getBoundingClientRect();return [r.left+(lo+180)/360*r.width, r.top+(85-la)/150*r.height]}",[m['la']+0.4,m['lo']+0.4])
    pg.mouse.click(xy[0],xy[1]); wait(700)
    pg.evaluate("document.getElementById('hk').style.opacity=0")
    pg.click('#ok'); wait(900)
    pg.evaluate("([res])=>{const h=document.getElementById('hk');h.querySelector('.pill').textContent='SOLUCIÓN';h.querySelector('.box').innerHTML=res+' ¿Lo habrías acertado? 👇';h.style.opacity=1}",[RES])
    wait(3200)
    cdp.send('Page.stopScreencast'); wait(200)
    # tarjeta final
    pg.set_content(open('/home/claude/video2/end.html').read()); pg.wait_for_timeout(500)
    pg.screenshot(path='/tmp/end.png'); b.close()
print(len(frames),'frames in',round(time.time()-t0,1),'s')
# encode: concat con duraciones reales
lst=[]
for k,(ts,d) in enumerate(frames):
    fn=f'{FR}/{k:05d}.jpg'; open(fn,'wb').write(base64.b64decode(d))
    dur=(frames[k+1][0]-ts) if k+1<len(frames) else 0.05
    lst.append(f"file '{fn}'\nduration {dur:.4f}")
lst.append(f"file '{FR}/{len(frames)-1:05d}.jpg'")
open('/tmp/list.txt','w').write('\n'.join(lst))
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i','/tmp/list.txt','-vf','scale=1080:1920:force_original_aspect_ratio=decrease,pad=1080:1920:(ow-iw)/2:(oh-ih)/2,fps=30,format=yuv420p','-c:v','libx264','-preset','veryfast','-crf','20','/tmp/game.mp4'],check=True)
subprocess.run(['ffmpeg','-loglevel','error','-y','-loop','1','-t','3.5','-i','/tmp/end.png','-vf','scale=1080:1920,fps=30,format=yuv420p,fade=in:0:8','-c:v','libx264','-preset','veryfast','-crf','20','/tmp/endv.mp4'],check=True)
open('/tmp/cat.txt','w').write("file '/tmp/game.mp4'\nfile '/tmp/endv.mp4'\n")
subprocess.run(['ffmpeg','-loglevel','error','-y','-f','concat','-safe','0','-i','/tmp/cat.txt','-c','copy','/tmp/silent.mp4'],check=True)
d=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0','/tmp/silent.mp4']))
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','/tmp/silent.mp4','-i','/home/claude/novarisegames.github.io/cronomapa/jugar/musica.mp3','-filter_complex',f'[1:a]atrim=0:{d},asetpts=PTS-STARTPTS,volume=0.8,afade=t=in:d=0.3,afade=t=out:st={d-1.5}:d=1.5[a]','-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart',OUT],check=True)
print('ok',OUT,round(d,1),'s')
