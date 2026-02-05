import {createServer} from 'http';
import {config} from "dotenv";
config()
import { getData, addData  } from './file.js';
const content={'content-type':"application/json"}
const PORT=Number(process.env.PORT)

const server=createServer(async(req,res)=>{
    if(req.method==="GET" && req.url==="/davlat"){
        const davlat=await getData();
        res.writeHead(200,content);
        res.end(JSON.stringify(davlat))
    }
    if(req.method==='GET' && req.url.startsWith('/davlat/')){
        const id=req.url.split("/")[2];
        const davlatlar=await getData();
        const davlat=davlatlar.find(el=>el.id===id);
        if(!davlat){
            res.writeHead(404,content);
            res.end(JSON.stringify({
                message:'user not found'}
            ))
        }
        res.writeHead(200,content);
        res.end(JSON.stringify(davlat))
    }
    if(req.method==='POST' && req.url==='/davlatlar/'){
        let body= ""
        req.on('data',(chunk)=>{
            body+=chunk;
        })
        req.on('end',async ()=>{
            const davlatlar=await getData()
            const id=davlatlar.length ? davlatlar.at(-1)?.id+1:1;
            const newdavlat={id,...JSON.parse(body)};
            davlatlar.push(newdavlat);
            await addData(davlatlar);
            res.writeHead(201, content);
            res.end(JSON.stringify(newdavlat))
        });
    }
    if(req.method==="PUT" && req.url.startsWith('/davlatlar/')){
        const id=req.url.split("/")[2];
        const davlatlar=await getData();
        const index=davlatlar.findIndex(el=>el.id==id);
        if(index==-1){
             res.writeHead(404,content);
            res.end(JSON.stringify({
                message:'user not found'}))
        }
        let body=""
        req.on('data',(chunk)=>{
            body+=chunk;
        })
        req.on('end',async ()=>{
            davlatlar[index]={
                id,...JSON.parse(body)};
            await addData(davlatlar);
            res.writeHead(200,content)
            return res.end(JSON.stringify(davlatlar[index]))
        })
    }
    if (req.method==='DELETE' && req.url.startsWith('/davlatlar/')){
        const id=req.url.split("/")[2];
        const davlatlar=await getData();
        const index=davlatlar.findIndex(el=>el.id==id);
        if(index==-1){
             res.writeHead(404,content);
            res.end(JSON.stringify({
                message:'user not found'}))
        }
        davlatlar.splice(index,1);
        await addData(davlatlar);
        res.writeHead(200,content)
        return res.end(JSON.stringify({message: 'deleted successfully'}))
    }

});
server.listen(PORT, ()=>{
    console.log("port300 da sever runn bo'lyapti")
})