import express from 'express'; import cors from 'cors'; import helmet from 'helmet';
const app=express(); app.use(helmet()); app.use(cors({origin:process.env.PUBLIC_SITE_URL||'http://localhost:5173',credentials:true})); app.use(express.json({limit:'2mb'}));
app.get('/health',(_,res)=>res.json({ok:true,project:'BRANCH ASECA DANGACHUA'}));
app.get('/api/v1/public/config',(_,res)=>res.json({organization:'ADIVASI SOCIO-EDUCATIONAL & CULTURAL ASSOCIATION, ODISHA (ASECA)',branch:'Dangachua',tagline:'Education • Culture • Community',excluded:['fees','payments','hostel']}));
app.listen(Number(process.env.PORT||4000),()=>console.log('ASECA API :4000'));
