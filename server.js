const express=require('express');
const session=require('express-session');
const path=require('path');
const XLSX=require('xlsx');
const db=require('./database-web');

const app=express();
const PORT=process.env.PORT||3000;
const SESSION_SECRET=process.env.SESSION_SECRET||'change-this-in-production';
app.use(express.json({limit:'2mb'}));
app.use(session({secret:SESSION_SECRET,resave:false,saveUninitialized:false,cookie:{httpOnly:true,sameSite:'lax',secure:process.env.NODE_ENV==='production',maxAge:8*60*60*1000}}));
db.initDB();

function auth(req,res,next){if(req.session.user)return next();return res.status(401).json({error:'Not authenticated'});}
function asyncHandler(fn){return (req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next)}

app.post('/api/login',asyncHandler((req,res)=>{const {username,password}=req.body||{};if(db.login(username,password)){req.session.user={username:String(username).trim(),role:'admin'};return res.json({ok:true})}return res.status(401).json({error:'Invalid username or password'});}));
app.post('/api/recover-password',asyncHandler((req,res)=>{try{db.recoverPassword(req.body?.username,req.body?.code,req.body?.newPassword);res.json({ok:true})}catch(e){res.status(400).json({error:e.message})}}));
app.post('/api/logout',auth,(req,res)=>req.session.destroy(()=>res.json({ok:true})));

app.get('/api/dashboard-stats',auth,(req,res)=>res.json(db.getDashboardStats()));
app.get('/api/customers',auth,(req,res)=>res.json(db.getCustomers()));
app.post('/api/customers',auth,(req,res)=>{try{res.json(db.addCustomer(req.body||{}))}catch(e){res.status(400).json({error:e.message})}});
app.get('/api/loans',auth,(req,res)=>res.json(db.getLoans()));
app.post('/api/loans',auth,(req,res)=>{try{res.json(db.addLoan(req.body||{}))}catch(e){res.status(400).json({error:e.message})}});
app.get('/api/payments',auth,(req,res)=>res.json(db.getPayments()));
app.post('/api/payments',auth,(req,res)=>{try{res.json(db.addPayment(req.body||{}))}catch(e){res.status(400).json({error:e.message})}});
app.get('/api/branches',auth,(req,res)=>res.json(db.getBranches()));
app.post('/api/branches',auth,(req,res)=>{try{res.json(db.addBranch(req.body?.name,req.body?.location,req.body?.manager))}catch(e){res.status(400).json({error:e.message})}});
app.get('/api/reports',auth,(req,res)=>res.json(db.getReports()));
app.post('/api/export-excel',auth,(req,res)=>{try{const {data=[],sheet='Report'}=req.body||{};const ws=XLSX.utils.json_to_sheet(data),wb=XLSX.utils.book_new();XLSX.utils.book_append_sheet(wb,ws,String(sheet).slice(0,31));const buf=XLSX.write(wb,{type:'buffer',bookType:'xlsx'});res.setHeader('Content-Type','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');res.setHeader('Content-Disposition',`attachment; filename="WorldProperties_${String(sheet).replace(/[^a-z0-9_-]/gi,'_')}_${new Date().toISOString().slice(0,10)}.xlsx"`);res.send(buf)}catch(e){res.status(400).json({error:e.message})}});

app.get('/api/session', (req,res)=>res.json({authenticated:!!req.session.user,user:req.session.user||null}));

app.get('/',(req,res)=>res.sendFile(path.join(__dirname,'app','login.html')));
app.get('/dashboard.html',auth,(req,res)=>res.sendFile(path.join(__dirname,'app','dashboard.html')));
app.use(express.static(path.join(__dirname,'app')));

app.use((err,req,res,next)=>{console.error(err);res.status(500).json({error:'Internal server error'});});
app.listen(PORT,()=>console.log(`World Properties Online running on http://localhost:${PORT}`));
