import sharp from 'sharp'
import {existsSync,mkdirSync} from 'node:fs'
for(let name of ['zippli','puddlum','glimkit']){
 const dir='dist/v1/'+name
 mkdirSync(dir,{recursive:true})
 let frames=[]
 const bounds=[200,200,0,0]
 for(let i=0;i<=48;i++){
  let input='.cache/'+name+'-'+i+'.png'
  if(!existsSync(input))throw Error(input)
  if(i===0){
   await sharp(input).webp({quality:94}).toFile(dir+'/portrait.webp')
   continue
  }
  let a=await sharp(input).ensureAlpha().extractChannel(3).raw().toBuffer()
  let box=[200,200,0,0]
  for(let k=0;k<a.length;k++)if(a[k]>12){
   let x=k%200,y=Math.floor(k/200)
   box[0]=Math.min(box[0],x);box[2]=Math.max(box[2],x);box[1]=Math.min(box[1],y);box[3]=Math.max(box[3],y)
  }
  if(box[0]<1||box[1]<1||box[2]>=199||box[3]>=199)console.error('check boundary',name,i,box)
  for(let k=0;k<4;k++)bounds[k]=(k>1?Math.max:Math.min)(bounds[k],box[k])
  frames.push({input,left:((i-1)%8)*200,top:Math.floor((i-1)/8)*200})
 }
 console.log(name,bounds)
 let sheet=await sharp({create:{width:1600,height:1200,channels:4,background:'#0000'}}).composite(frames).png({compressionLevel:9,palette:true,quality:100,dither:0.24}).toBuffer()
 await sharp(sheet).resize(800).png().toFile('.cache/'+name+'-check.png')
 await import('node:fs/promises').then(f=>f.writeFile(dir+'/sheet.png',sheet))
}
