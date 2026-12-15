// 2교시 · 표의 행과 열
const grid2=(heads,rows,style=()=>0)=>{
 const w=692/heads.length,h=Math.min(51,190/rows.length)
 return box(14,4,692,42,fog)+each(heads,(s,j)=>text(14+(j+.5)*w,31,s,muted,600,18))+
 each(rows,(r,i)=>each(r,(s,j)=>{
  const a=style(i,j),x=14+j*w,y=48+i*h
  return (a?box(x+1,y+1,w-2,h-3,a===2?peach:mint,4):'')+line(x,y+h,x+w,y+h)+
    text(x+w/2,y+h/2+6,s,a===2?orange:a?sea:ink,a?700:500,19)
 }))
}
const delivery2=[['1km','맑음','15분',0],['3km','비','34분',1],['2km','맑음','22분',0],['4km','비','40분',1]]
const orderCols2=['거리','날씨','배달 시간','지연 여부']
const wait2=[['A',7],['B',4],['C',15],['D',4],['E',10]]

const sd2=a=>Math.sqrt(sum(a.map(x=>(x-avg(a))**2))/(a.length-1))

// 3단계 · 두 열의 관계
const groups2=[[5,1],[6,3]]
const pearson2=(a,b)=>{
 const ax=a.map(x=>x-avg(a)),bx=b.map(x=>x-avg(b))
 return sum(ax.map((v,i)=>v*bx[i]))/Math.sqrt(sum(ax.map(v=>v*v))*sum(bx.map(v=>v*v)))
}
const grades2=[[60,70,80,90,95],[63,75,79,87,97],[74,58,92,70,85]]
const students2=[[1,55],[1.5,66],[2,61],[2.5,72],[3,67],[3,84],[3.5,77],[4,90],[4.5,82],[5,96]]
