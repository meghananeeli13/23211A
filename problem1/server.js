import express from 'express';
import axios from 'axios';
const app=express();
const PORT=8080;
app.use(express.json());

app.get('/numbers',async(req,res)=>{
    let url=req.query.url;
    if(!url) return res.json({numbers:[]});
    if(!Array.isArray(url)) url=[url];
    const validurls=url.filter(url=>{
        try{
            new URL(url);
            return true;
        } catch {
            return false;
        }
    });
    const fetchwithouttimeout=(url)=>{
        return axios.get(url,{timeout:450}).then(response=>response.data.numbers ||[])
        .catch(()=>[]);
    };
    const result=await Promise.all(validurls.map(fetchwithouttimeout));

    const merged=result.flat();

    const unique=[...new Set(merged)].sort((a,b)=>a-b);

    res.json({numbers:unique});
});



app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);  
});
