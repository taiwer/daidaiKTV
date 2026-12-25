const fs=require('fs'),{Resvg}=require('@resvg/resvg-js')
const dir='玳玳K歌Logo/',pub='Netease-KTV-main/apps/web/public/'
const raw=fs.readFileSync(dir+'歪头猫原图.png')
const embed=buf=>'<image width="128" height="128" xlink:href="data:image/png;base64,'+buf.toString('base64')+'"/>'
const mark='<clipPath id="round"><rect width="128" height="128" rx="28"/></clipPath><g clip-path="url(#round)">'+embed(raw)+'</g>'
const svg=(w,h,body)=>`<svg xmlns:xlink="http://www.w3.org/1999/xlink" xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`
const icon=svg(128,128,mark)
const png=(s,n)=>new Resvg(s,{fitTo:{mode:'width',value:n},font:{fontFiles:['/System/Library/Fonts/STHeiti Medium.ttc'],loadSystemFonts:true}}).render().asPng()
fs.writeFileSync(pub+'favicon.svg',icon)
fs.writeFileSync(dir+'玳玳K歌.svg',icon)
fs.writeFileSync(dir+'玳玳K歌.png',png(icon,1024))
for(const [name,n] of [['apple-touch-icon',180],['icon-192',192],['icon-512',512],['icon-maskable-512',512]]){
 const data=png(svg(128,128,embed(raw)),n)
 for(const prefix of ['','cat-','portrait-'])fs.writeFileSync(pub+'icons/'+prefix+name+'.png',data)
}
fs.writeFileSync(pub+'daidai-cat.svg',icon)
fs.writeFileSync(pub+'portrait.png',png(icon,256))
const lock=svg(500,160,`<rect width="500" height="160" rx="32" fill="#100d1e"/><g transform="translate(22 22) scale(.90625)">${mark}</g><text x="170" y="107" font-family="PingFang SC,Heiti SC" font-weight="700" font-size="76" fill="white" stroke="white" stroke-width="1.5">玳玳<tspan fill="#ff538e" stroke="#ff538e" dy="6" dx="4">K</tspan><tspan dy="-6" dx="4">歌</tspan></text>`)
fs.writeFileSync(dir+'横版.svg',lock);fs.writeFileSync(dir+'横版.png',png(lock,500))
