// 3교시. 표의 상태가 바뀔 때마다 같은 자료에서 처리 결과와 설명을 함께 계산한다.
const c3table=(heads,rows,color=()=>ink,x=8,w=704)=>{
 const dy=Math.min(56,238/(rows.length+1)),cw=w/heads.length,y=(250-dy*(rows.length+1))/2
 return box(x,y,w,dy-3,fog)+each(heads,(h,i)=>text(x+cw*(i+.5),y+dy/2+5,h,muted,600,17))
 +each(rows,(r,i)=>{
  const top=y+(i+1)*dy
  return line(x,top+dy-1,x+w,top+dy-1)+each(r,(v,j)=>{
   const c=color(i,j,v),cx=x+cw*(j+.5)
   return ([orange,sea].includes(c)?box(cx-cw/2+3,top+3,cw-6,dy-8,c===orange?peach:mint,5):'')+text(cx,top+dy/2+5,v,c,c===ink?500:650,18)
  })
 })
}
const c3pair=(a,b,ar,br,ac,bc)=>c3table(a,ar,ac,3,326)+arrow(341,125,379,125,muted)+c3table(b,br,bc,391,326)

const c3orders=[['포장',3,5,7],['배달',15,20,28]]
const c3mid=a=>{const b=[...a].sort((x,y)=>x-y),i=Math.floor(b.length/2);return (b[i]+b[b.length-1-i])/2}
