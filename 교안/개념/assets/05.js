// 5교시. 학습을 처음 살펴보는 예에는 빵집의 주문과 배달 기록을 사용한다.
const flow5=(cards)=>each(cards,([k,v,n],i)=>{
 const x=120+i*240
 return box(x-99,40,198,170,i===2?mint:fog,14)+text(x,81,k,muted,600,18)+text(x,133,v,i===2?sea:ink,700,25)+text(x,179,n,muted,550,17)+(i<2?arrow(x+104,125,x+136,125,sea):'')
})
const table5=(head,rows,focus=-1,focusCol=-1)=>{
 const dx=694/head.length,dy=196/rows.length
 return box(13,4,694,42,fog)+each(head,(h,j)=>text(13+dx*(j+.5),31,h,muted,650,17))+
 each(rows,(a,i)=>{const y=48+(i+.5)*dy
 return (i===focus?box(13,y-dy/2+2,694,dy-4,mint):'')+line(13,y+dy/2,707,y+dy/2)+each(a,(v,j)=>text(13+dx*(j+.5),y+6,v,i===focus||j===focusCol?sea:ink,i===focus||j===focusCol?700:550,18))})
}
const price5=R('빵 한 개의 가격',1,4,2,1,'천 원'),order5=R('주문 수량',1,6,4,1,'개')
const dist5=R('배달 거리',1,6,4,1,'km')
const groups5=(values,labels,centers=[],which=-1)=>{
 const X=v=>40+v*26.5,C=[sea,orange,'#27735a']
 return axis([0,4,8,12,16,20,24],X,193)+each(centers,(v,i)=>line(X(v),75,X(v),183,C[i],2,'5 4')+pill(X(v),45,'중심 '+f(v),C[i],fog,105))+
 each(values,(v,i)=>{const c=labels[i]<0?muted:C[labels[i]];return (i===which?dot(X(v),136,c):circle(X(v),136,10,c))+text(X(v),114,v,c,700)})
}
const visit5=[2,3,5,15,18,21]
const graph5=(F,d,yMax,yTitle)=>{
 const X=n=>72+87*n,Y=v=>198-164*v/yMax
 return axis(seq(7),X,198)+text(650,222,'거리(km)',muted,550,16)+text(4,16,yTitle,muted,550,15,'start')+
 each([0,yMax/2,yMax],v=>line(72,Y(v),594,Y(v))+text(57,Y(v)+5,v,muted,550,16,'end'))+
 `<polyline fill="none" stroke="${sea}" stroke-width="3.5" points="${seq(121).map(j=>[X(j/20),Y(F(j/20))].join(',')).join(' ')}"/>`+
 line(X(d),198,X(d),Y(F(d)),orange,2,'4 4')+line(72,Y(F(d)),X(d),Y(F(d)),orange,2,'4 4')+dot(X(d),Y(F(d)),orange)
}
const outcome5=b=>b?'지연':'정시',as5=b=>b?'지연으로':'정시로'
const match5=(a,b)=>each(['실제','예측'],(v,j)=>text(45,95+j*70,v,muted,650,18)+each(a,(k,i)=>{
 const x=117+i*61,y=89+j*70,flag=b[i]!==k
 return (flag&&!j?box(x-28,53,56,143,peach):'')+(!j?text(x,36,(i+1)+'번',muted,550,15):'')+text(x,y+6,outcome5(j?b[i]:k),flag?orange:sea,700,18)+(flag&&j?text(x,222,'불일치',orange,600,15):'')
}))
const actual5=[0,0,1,0,0,1,0,1,0,0],pred5=[[0,0,1,1,0,1,0,0,0,0],[1,0,1,0,0,0,0,1,1,0]]

const tree5=(d,labels)=>{
 const near=d<=3.5
 return each([true,false],(b,j)=>{
  const x=185+j*350,c=near===b?sea:muted
  return line(360,69,x,180,near===b?sea:rule,near===b?4:2)+text(x,114,b?'예':'아니요',c,650)+pill(x,184,outcome5(j),near===b?'white':muted,near===b?sea:fog,162)+text(x,230,labels?'리프 노드 '+(j+1):b?'3.5km 이하':'3.5km 초과',c,600)
 })+text(360,22,labels?'루트 노드 0':'첫 번째 질문',muted,600)+pill(360,59,'배달 거리가 3.5km 이하인가요?',sea,mint,295)
}

const votes5=(probs,selected=-1)=>table5(['모델','지연 확률','개별 예측'],probs.map((p,i)=>['트리 '+(i+1),p+'%',outcome5(p>=50)]),selected)

const gini5=(n,k)=>2*(k/n)*(1-k/n)
const dots5=(x,y,n,k)=>each(seq(n),i=>circle(x+(i-(n-1)/2)*46,y,18,i<n-k?sea:orange)+text(x+(i-(n-1)/2)*46,y+5,i<n-k?'정':'지','white',650,15))
