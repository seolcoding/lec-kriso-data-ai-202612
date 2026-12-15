;(()=>{
 const l=lessons[0],plot=$('#graphic'),menu=$('#menu'),stage=$('.stage')
 let values=l.inputs.map(o=>o.v),reading=false,pointer=null
 const fit=()=>{
  if(document.body.classList.contains('read'))return
  const apply=(el,start,min,limit)=>{
   el.style.fontSize=start+'px'
   while(start>min&&el.offsetHeight>limit)el.style.fontSize=--start+'px'
  }
  apply($('.title'),41,32,55)
  apply($('#def'),25,19,42)
  apply($('#readout'),21,17,53)
  for(const item of document.querySelectorAll('#stats strong'))apply(item,29,19,40)
  $('.controls').classList.remove('compact')
  if($('.controls').offsetHeight>$('.experiment').offsetHeight)$('.controls').classList.add('compact')
 }
 function draw(){
  const [svg,stats,note]=l.draw(...values)
  plot.innerHTML=svg
  plot.setAttribute('aria-label',l.context+'. '+stats.map(([k,v])=>k+' '+v).join(', ')+'. '+note)
  $('#stats').innerHTML=each(stats,([k,v])=>`<div><small>${k}</small><strong>${v}</strong></div>`)
  $('#readout').textContent=note
  l.inputs.forEach((o,j)=>{
   if(o.l)$(`#t${j}`).querySelectorAll('button').forEach((button,i)=>button.setAttribute('aria-pressed',values[j]===i))
   else{
    const input=$(`#i${j}`)
    input.value=values[j]
    input.setAttribute('aria-valuetext',values[j]+o.u)
    $(`#o${j}`).value=values[j]+o.u
   }
  })
  fit()
 }
 $('.tools').innerHTML=each(l.inputs,(o,j)=>o.l?
 `<div class="tool" id="t${j}"><span>${o.name}</span><div class="toggle" role="group" aria-label="${o.name}">${each(o.l,(s,i)=>`<button data-value="${i}">${s}</button>`)}</div></div>`:
 `<div class="tool"><div class="row"><label for="i${j}">${o.name}</label><output for="i${j}" id="o${j}"></output></div><input id="i${j}" type="range" min="${o.a}" max="${o.b}" step="${o.step}"><div class="ends"><div>${o.a}${o.u}</div><div>${o.b}${o.u}</div></div></div>`)
 l.inputs.forEach((o,j)=>{
  if(o.l)$(`#t${j}`).onclick=e=>{if(e.target.matches('button')){values[j]=+e.target.dataset.value;draw()}}
  else $(`#i${j}`).oninput=e=>{values[j]=+e.target.value;draw()}
 })
 if(l.drag){
  const r=l.inputs[0]
  plot.dataset.drag=l.name==='평균'?'y':l.name==='산점도'?'dot':'x'
  const adjust=e=>{
   if(e.pointerId!==pointer)return
   const {x,y}=new DOMPoint(e.clientX,e.clientY).matrixTransform(plot.getScreenCTM().inverse())
   const v=r.a+Math.round((l.drag(x,y)-r.a)/r.step)*r.step
   values[0]=f(Math.min(r.b,Math.max(r.a,v)),6)
   draw()
  }
  plot.onpointerdown=e=>{
   if(e.button!==0)return
   pointer=e.pointerId
   plot.setPointerCapture(pointer)
   adjust(e)
  }
  plot.onpointermove=adjust
  plot.onlostpointercapture=()=>{pointer=null}
 }
 function zoom(on){
  $('.figure').classList.toggle('large',on)
  $('#zoom').setAttribute('aria-pressed',String(on))
  $('#zoom').textContent=on?'축소':'확대'
  if(!on)$('.figure').scrollLeft=0
 }
 $('#zoom').onclick=()=>zoom(!$('.figure').classList.contains('large'))
 $('#reset').onclick=()=>{values=l.inputs.map(o=>o.v);zoom(false);draw()}
 $('#origin').onclick=()=>menu.showModal()
 $('.close').onclick=()=>menu.close()
 menu.onclick=e=>{
  const r=menu.getBoundingClientRect()
  if(e.target===menu&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))menu.close()
 }
 function size(){
  const auto=innerWidth<800||innerWidth/innerHeight<1.05
  const read=reading||auto
  document.documentElement.style.setProperty('--scale',Math.min(stage.clientWidth/1280,stage.clientHeight/720))
  document.body.classList.toggle('read',read)
  $('#reading').setAttribute('aria-pressed',read)
  $('#reading').hidden=auto
  if(read){
   for(const e of document.querySelectorAll('.title,#def,#stats strong,#readout'))e.style.removeProperty('font-size')
   $('.controls').classList.remove('compact')
  }else fit()
 }
 $('#reading').onclick=()=>{reading=!reading;size();stage.scrollTop=0}
 $('#fullscreen').hidden=!document.fullscreenEnabled
 $('#fullscreen').onclick=async()=>{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
 document.onfullscreenchange=()=>{$('#fullscreen').textContent=document.fullscreenElement?'전체 화면 종료':'전체 화면';size()}
 window.onkeydown=e=>{
  if(menu.open||e.target.matches('input')||e.altKey||e.metaKey||e.ctrlKey)return
  if(['ArrowLeft','PageUp'].includes(e.key))$('#prev')?.click()
  if(['ArrowRight','PageDown'].includes(e.key))$('#next')?.click()
  if(e.key.toLowerCase()==='t')$('#toc').click()
  if(e.key.toLowerCase()==='r'&&!$('#reading').hidden)$('#reading').click()
 }
 window.onresize=size
 size()
 draw()
 document.fonts.ready.then(fit)
})()
