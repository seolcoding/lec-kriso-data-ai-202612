// 메일마다 모델 점수와 실제 분류를 따로 둔다. 스팸이 1이다.
const letters6=[8,13,19,24,32,51,68,42,80,94].map((p,i)=>({p,s:i>=7}))
const threshold6=()=>R('스팸 분류 임계값',10,90,50,5,'%')
const score6=t=>{
 const tp=letters6.filter(l=>l.s&&l.p>=t).length,fp=letters6.filter(l=>!l.s&&l.p>=t).length,fn=3-tp,tn=7-fp
 return {tp,fp,tn,fn,acc:(tp+tn)/10,pr:tp/(tp+fp),rc:tp/3,f1:2*tp/(2*tp+fp+fn)}
}
const mat6=({tn,fp,fn,tp},idx=[0,1,2,3])=>
 text(324,29,'일반 예측 (0)',muted,600,18)+text(551,29,'스팸 예측 (1)',muted,600,18)+
 text(121,96,'실제 일반 (0)',ink,600,19)+text(121,193,'실제 스팸 (1)',ink,600,19)+
 each([tn,fp,fn,tp],(v,i)=>{const on=idx.includes(i),ok=[0,3].includes(i),x=324+i%2*227,y=i<2?90:188,c=on?(ok?sea:orange):muted
 return box(x-109,y-43,218,87,on?(ok?mint:peach):fog,7,on?(ok?sea:orange):'none')+text(x,y+2,v+'통',c,700,28)+text(x,y+28,['TN','FP','FN','TP'][i],c,600,16)})
const bars6=(rows,max=1)=>each(rows,([name,n,value,c=sea],i)=>{
 const y=(i+.5)*226/rows.length+10
 return text(155,y+6,name,ink,600,18,'end')+box(175,y-15,385,30,fog)+box(175,y-15,385*n/max,30,c)+text(580,y+6,value,c,700,20,'start')
})
const flow6=(items,active)=>each(items,([a,b],i)=>{
 const x=120+i*240,sel=i===active
 return box(x-99,59,198,130,sel?mint:fog,10,sel?sea:'none')+text(x,106,a,sel?sea:muted,650,18)+text(x,153,b,sel?sea:ink,700,21)+(i<2?arrow(x+103,124,x+136,124):'')
})

const mailCaption6='일반 0 · 스팸 1　스팸 확률이 임계값 이상이면 1로 분류'

const temp6=()=>R('수요일 예측 기온',15,35,29,1,'°C')
const weather6=(n,squared)=>each([15,20,25],(v,i)=>{
 const p=[15,18,n][i],e=dist(p,v),x=129+i*231
 return box(x-104,15,208,218,fog)+text(x,49,['월요일','화요일','수요일'][i],muted,600)+text(x,90,'실제 '+v+'°C',ink,600,20)+text(x,124,'예측 '+p+'°C',sea,600,20)+line(x-83,147,x+83,147)+text(x,177,squared?'오차의 제곱':'오차의 절댓값',muted,500,16)+text(x,213,squared?e+'² = '+e**2:e+'°C',orange,700,24)
})

const tree6=(x,y,width,height,d,active=true)=>{
 const c=active?sea:muted
 function node(a,b,dx,k){
  const leaf=k===0
  return (leaf?'':each([-1,1],m=>line(a,b,a+m*dx,b+height/d,c,2)+node(a+m*dx,b+height/d,dx/2,k-1)))+circle(a,b,leaf?5:7,leaf?orange:c,'white',1)
 }
 return node(x,y,width/4,d)
}

const folds6=(active,groups)=>each(groups,(g,i)=>{
 const x=130+i*230,e=i===active
 return box(x-103,34,206,171,e?peach:mint)+text(x,75,'폴드 '+(i+1),ink,600,20)+each(g,(s,j)=>circle(x+44*(j-1),119,16,s?orange:sea))+text(x,180,e?'평가':'학습',e?orange:sea,700,20)
})+text(360,238,'파란 원은 일반 메일, 주황 원은 스팸 메일입니다.',muted)
const turn6=()=>R('평가 회차',1,3,1,1,'회')
const search6=(rows,cols,ids)=>text(363,23,'최대 깊이',muted,600)+
 each(seq(cols),i=>text(212+i*140,57,i+2,sea,650,19))+each(seq(rows),j=>text(136,100+j*56,'트리 '+(j+1)*50+'개',muted,550,17,'end')+
 each(seq(cols),i=>{const n=ids.indexOf(j*cols+i),x=212+i*140,y=93+j*56
 return pill(x,y,n<0?'–':(n+1)+'번',n<0?muted:sea,n<0?fog:mint,120)}))

const checks6=[['가',61,1],['나',92,1],['다',38,0],['라',79,0],['마',12,0],['바',54,1]].sort((a,b)=>b[1]-a[1])
const inspect6=(n,show)=>each(checks6,([s,p,v],j)=>{
 const x=75+j*114,on=j<n
 return box(x-51,10,102,222,on?mint:fog)+text(x,41,j+1+'위',on?sea:muted,600)+text(x,81,'제품 '+s,ink,650,19)+text(x,121,p+'%',on?sea:ink,700,23)+line(x-36,142,x+36,142)+text(x,172,'실제 결과',muted,500,15)+text(x,207,show?v?'이상':'정상':'?',show&&v?orange:muted,650,19)
})
