// 4교시. 파란색은 선택한 값, 적갈색은 비교할 값 또는 검증용 기록.
const c4Table=(headers,rows,highlight=()=>0)=>{
 const h=Math.min(62,198/rows.length),w=700/headers.length,y=(250-44-h*rows.length)/2
 return box(10,y,700,44,fog)+each(headers,(s,j)=>text(10+w*(j+.5),y+28,s,muted,600,17))+
 each(rows,(row,i)=>line(10,y+44+(i+1)*h,710,y+44+(i+1)*h)+each(row,(s,j)=>{
  const x=10+w*(j+.5),cy=y+44+h*(i+.5),a=highlight(i,j)
  return (a?box(x-w/2+5,cy-h/2+4,w-10,h-8,a===2?peach:mint):'')+text(x,cy+6,s,a===2?orange:a?sea:ink,a?700:500,19)
 }))
}
const c4Flow=(steps)=>each(steps,([k,v,a],i)=>{
 const w=720/steps.length,x=w*(i+.5)
 return box(x-w/2+18,53,w-36,140,a===2?peach:a?mint:fog,12)+text(x,98,k,muted,550,17)+text(x,151,v,a===2?orange:a?sea:ink,700,String(v).length>10?19:23)+(i<steps.length-1?arrow(x+w/2-11,123,x+w/2+11,123):'')
})
const c4Orders=[['가',1,2,0],['나',3,4,1],['다',2,1,0],['라',2,5,1]]

const c4Drinks=['라테','홍차','주스'],c4Drink=P('주문한 음료',c4Drinks.join('|'),1)
const c4Batch=(ids,n,hot=[])=>each(ids,(s,i)=>{
 const x=45+70*i,c=i<n?sea:orange
 return box(x-30,72,60,96,i<n?mint:peach)+text(x,108,s,c,700,20)+text(x,146,hot.includes(s)?'지연':hot.length?'정시':i<n?'학습':'검증',c,600,16)})+
 text(10+n*35,44,'학습용',sea,700,18)+text(10+(10+n)*35,44,'검증용',orange,700,18)+line(10+n*70,57,10+n*70,203,muted,1,'4 4')

const c4Scale=(v,lo,hi,label,anchors,color=sea)=>{
 const X=x=>69+(x-lo)/(hi-lo)*582
 return box(X(0),105,X(1)-X(0),48,mint,6)+axis(anchors,X,153)+
 text(X(v),48,label,color,700,20)+arrow(X(v),62,X(v),102,color)+dot(X(v),129,color)+text(360,221,'학습용 최솟값 0에서 최댓값 1까지',muted,500,17)
}
