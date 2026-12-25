const fs=require('fs'),{Resvg}=require('@resvg/resvg-js')
const dir='玳玳K歌Logo/',pub='Netease-KTV-main/apps/web/public/'
const mark=`<defs><linearGradient id="dd" x1="0" y1="0" x2=".82" y2="1"><stop stop-color="#ff845d"/><stop offset=".42" stop-color="#fc3579"/><stop offset="1" stop-color="#7135f5"/></linearGradient></defs>
<rect width="128" height="128" rx="32" fill="url(#dd)"/>
<g fill="none" stroke="white" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">
<path d="M31 35h14a29 29 0 0 1 0 58H31Z"/>
<path d="M53 35h12a29 29 0 0 1 0 58H53Z"/>
</g>
<path d="M62 93v14m-12 0h24" stroke="white" stroke-width="7" stroke-linecap="round"/><path fill="#ffec96" d="M96 14Q98 28 111 30Q98 32 96 46Q94 32 81 30Q94 28 96 14Z"/>`
const svg=(w,h,body)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`
const icon=svg(128,128,mark)
const png=(s,n)=>new Resvg(s,{fitTo:{mode:'width',value:n},font:{fontFiles:['/System/Library/Fonts/STHeiti Medium.ttc'],loadSystemFonts:true}}).render().asPng()
fs.writeFileSync(pub+'favicon.svg',icon)
fs.writeFileSync(dir+'玳玳K歌.svg',icon)
fs.writeFileSync(dir+'玳玳K歌.png',png(icon,1024))
for(const [name,n] of [['apple-touch-icon',180],['icon-192',192],['icon-512',512],['icon-maskable-512',512]])fs.writeFileSync(pub+'icons/'+name+'.png',png(name.includes('maskable')?icon.replace('rx="32"','rx="0"'):icon,n))
const lock=svg(500,160,`<rect width="500" height="160" rx="32" fill="#100d1e"/><g transform="translate(22 22) scale(.90625)">${mark}</g><text x="170" y="107" font-family="PingFang SC,Heiti SC" font-weight="700" font-size="76" fill="white" stroke="white" stroke-width="1.5">玳玳<tspan fill="#ff538e" stroke="#ff538e" dy="6" dx="4">K</tspan><tspan dy="-6" dx="4">歌</tspan></text>`)
fs.writeFileSync(dir+'横版.svg',lock);fs.writeFileSync(dir+'横版.png',png(lock,500))
