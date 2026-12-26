import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {courses} from '../src/data/courses.js';
import {connectDatabase,findUserByEmail,createUser,getUserById,ensureAdmin,getProgress,saveProgress,listContent,getContent,saveContent,createNotification,listNotifications,markNotificationRead} from './db.js';

const app=express(),port=Number(process.env.PORT)||4000,secret=process.env.JWT_SECRET||(process.env.NODE_ENV==='production'?'': 'local-only-development-secret-change-me');
if(!secret)throw new Error('JWT_SECRET must be set in production.');
const corsOrigin=process.env.NODE_ENV==='production'&&process.env.CLIENT_ORIGIN?process.env.CLIENT_ORIGIN:true;
app.use(cors({origin:corsOrigin,credentials:true}));app.use(express.json({limit:'1mb'}));
const tokenFor=user=>jwt.sign({sub:String(user._id),role:user.role},secret,{expiresIn:'7d'});
const safeUser=user=>({id:String(user._id),name:user.name,email:user.email,role:user.role});
async function auth(req,res,next){try{const token=(req.headers.authorization||'').replace(/^Bearer\s+/i,'');if(!token)return res.status(401).json({error:'Sign in to continue.'});const claims=jwt.verify(token,secret),user=await getUserById(claims.sub);if(!user)return res.status(401).json({error:'This account is no longer available.'});req.user=user;next()}catch{return res.status(401).json({error:'Your session expired. Sign in again.'})}}
function admin(req,res,next){if(req.user?.role!=='admin')return res.status(403).json({error:'Administrator access required.'});next()}
const validEmail=value=>/^\S+@\S+\.\S+$/.test(value||'');

app.get('/api/health',(_req,res)=>res.json({ok:true,database:process.env.MONGODB_URI?'mongodb':'local-json'}));
app.post('/api/auth/register',async(req,res)=>{try{const {name,email,password}=req.body||{};if(!name?.trim()||!validEmail(email)||typeof password!=='string'||password.length<8)return res.status(400).json({error:'Enter a name, valid email, and password of at least 8 characters.'});if(await findUserByEmail(email))return res.status(409).json({error:'An account with this email already exists.'});const passwordHash=await bcrypt.hash(password,12),user=await createUser({name:name.trim(),email:email.toLowerCase(),passwordHash,role:'student'});return res.status(201).json({token:tokenFor(user),user:safeUser(user)})}catch(e){if(e?.code===11000)return res.status(409).json({error:'An account with this email already exists.'});console.error(e);return res.status(500).json({error:'Could not create account.'})}});
app.post('/api/auth/login',async(req,res)=>{try{const {email,password}=req.body||{},user=await findUserByEmail(String(email||''));if(!user||!await bcrypt.compare(String(password||''),user.passwordHash))return res.status(401).json({error:'Email or password is incorrect.'});return res.json({token:tokenFor(user),user:safeUser(user)})}catch(e){console.error(e);return res.status(500).json({error:'Could not sign in.'})}});
app.get('/api/auth/me',auth,(req,res)=>res.json({user:safeUser(req.user)}));
app.get('/api/progress',auth,async(req,res)=>res.json(await getProgress(String(req.user._id))));
app.put('/api/progress',auth,async(req,res)=>{if(!req.body||typeof req.body!=='object'||JSON.stringify(req.body).length>100_000)return res.status(400).json({error:'Invalid progress data.'});await saveProgress(String(req.user._id),req.body);res.json({ok:true})});
app.get('/api/notifications',auth,async(req,res)=>res.json({notifications:await listNotifications(String(req.user._id))}));
app.put('/api/notifications/:id/read',auth,async(req,res)=>{const ok=await markNotificationRead(req.params.id,String(req.user._id));if(!ok)return res.status(404).json({error:'Notification not found.'});res.json({ok:true})});
app.get('/api/content',async(_req,res)=>{const saved=await listContent(),byChapter=new Map(saved.map(x=>[Number(x.chapter),x]));res.json([4,5,6].filter(n=>courses[String(n)]).map(n=>({chapter:n,title:courses[String(n)].title,arTitle:courses[String(n)].arTitle,sections:courses[String(n)].sections,...(byChapter.get(n)||{})}))) });
app.put('/api/content/:chapter',auth,admin,async(req,res)=>{const chapter=Number(req.params.chapter),base=courses[String(chapter)],data=req.body||{};if(!base)return res.status(404).json({error:'Chapter not found.'});if(!Array.isArray(data.sections)||data.sections.length!==base.sections.length)return res.status(400).json({error:'Keep the chapter section structure unchanged.'});for(let i=0;i<data.sections.length;i++){if(!Array.isArray(data.sections[i].topics)||data.sections[i].topics.length!==base.sections[i].topics.length)return res.status(400).json({error:`Topic structure for section ${base.sections[i].id} must match the course.`});for(const t of data.sections[i].topics){if(!Array.isArray(t)||t.length<3||t.slice(0,3).some(v=>typeof v!=='string'))return res.status(400).json({error:'Each topic needs an English title, Arabic explanation, and English explanation.'})}}const result=await saveContent(chapter,{title:String(data.title||base.title),arTitle:String(data.arTitle||base.arTitle),sections:data.sections},String(req.user._id));await createNotification({title:'New course update',message:`Chapter ${chapter} · ${result.title||base.title} has new or updated learning content.`,href:`/chapter/${chapter}`,createdBy:String(req.user._id)});res.json(result)});

const dirname=path.dirname(fileURLToPath(import.meta.url));
if(process.env.NODE_ENV==='production'){const dist=path.resolve(dirname,'../dist');app.use(express.static(dist));app.get(/^(?!\/api).*/,(_req,res)=>res.sendFile(path.join(dist,'index.html')))}
await connectDatabase();if(process.env.ADMIN_EMAIL&&process.env.ADMIN_PASSWORD){await ensureAdmin({name:process.env.ADMIN_NAME||'Study Queen Admin',email:process.env.ADMIN_EMAIL,passwordHash:await bcrypt.hash(process.env.ADMIN_PASSWORD,12)});console.log('Administrator account is ready')}else console.warn('ADMIN_EMAIL and ADMIN_PASSWORD are unset: admin bootstrap is disabled');
app.listen(port,'0.0.0.0',()=>console.log(`Study Queen API listening on ${port}`));
