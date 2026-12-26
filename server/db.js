import fs from 'node:fs';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
import mongoose from 'mongoose';

const localFile=path.resolve('data/local-db.json');
const useMongo=Boolean(process.env.MONGODB_URI);
const User=mongoose.model('User',new mongoose.Schema({name:{type:String,required:true},email:{type:String,required:true,unique:true,lowercase:true},passwordHash:{type:String,required:true},role:{type:String,enum:['student','admin'],default:'student'},createdAt:{type:Date,default:Date.now}}));
const Progress=mongoose.model('Progress',new mongoose.Schema({userId:{type:mongoose.Schema.Types.ObjectId,required:true,unique:true},data:{type:mongoose.Schema.Types.Mixed,default:{}}},{timestamps:true}));
const Content=mongoose.model('CourseContent',new mongoose.Schema({chapter:{type:Number,required:true,unique:true},sections:{type:mongoose.Schema.Types.Mixed,required:true},title:String,arTitle:String,updatedBy:mongoose.Schema.Types.ObjectId},{timestamps:true}));
const Notification=mongoose.model('Notification',new mongoose.Schema({title:{type:String,required:true},message:{type:String,required:true},href:{type:String,default:'/courses'},createdBy:mongoose.Schema.Types.ObjectId,readBy:[mongoose.Schema.Types.ObjectId]},{timestamps:true}));

function localRead(){try{const data=JSON.parse(fs.readFileSync(localFile,'utf8'));return {...data,notifications:data.notifications||[]}}catch{return {users:[],progress:{},content:{},notifications:[]}}}
function localWrite(data){fs.mkdirSync(path.dirname(localFile),{recursive:true});fs.writeFileSync(localFile,JSON.stringify(data,null,2),'utf8')}
export async function connectDatabase(){if(useMongo){await mongoose.connect(process.env.MONGODB_URI);console.log('MongoDB connected')}else console.warn('MONGODB_URI is unset: using local JSON persistence in data/local-db.json')}
export async function findUserByEmail(email){if(useMongo)return User.findOne({email:email.toLowerCase()});return localRead().users.find(u=>u.email===email.toLowerCase())||null}
export async function createUser(record){if(useMongo)return User.create(record);const db=localRead(),user={...record,_id:randomUUID(),createdAt:new Date().toISOString()};db.users.push(user);localWrite(db);return user}
export async function getUserById(id){if(useMongo)return User.findById(id);return localRead().users.find(u=>u._id===id)||null}
export async function ensureAdmin({name,email,passwordHash}){if(!email||!passwordHash)return;const old=await findUserByEmail(email);if(old){if(useMongo&&old.role!=='admin'){old.role='admin';await old.save()}else if(!useMongo&&old.role!=='admin'){const db=localRead(),i=db.users.findIndex(x=>x.email===email.toLowerCase());db.users[i].role='admin';localWrite(db)}return}await createUser({name,email:email.toLowerCase(),passwordHash,role:'admin'})}
export async function getProgress(userId){if(useMongo){const row=await Progress.findOne({userId});return row?.data||{}}return localRead().progress[userId]||{}}
export async function saveProgress(userId,data){if(useMongo){await Progress.findOneAndUpdate({userId},{data},{upsert:true,new:true});return}const db=localRead();db.progress[userId]=data;localWrite(db)}
export async function listContent(){if(useMongo)return Content.find().lean();return Object.values(localRead().content)}
export async function getContent(chapter){if(useMongo)return Content.findOne({chapter}).lean();return localRead().content[chapter]||null}
export async function saveContent(chapter,data,userId){const row={chapter,title:data.title,arTitle:data.arTitle,sections:data.sections,updatedBy:userId};if(useMongo)return Content.findOneAndUpdate({chapter},row,{upsert:true,new:true,lean:true});const db=localRead();db.content[chapter]={...row,updatedAt:new Date().toISOString()};localWrite(db);return db.content[chapter]}
export async function createNotification({title,message,href,createdBy}){const row={title,message,href,createdBy};if(useMongo)return Notification.create(row);const db=localRead(),notification={...row,_id:randomUUID(),readBy:[],createdAt:new Date().toISOString()};db.notifications.unshift(notification);localWrite(db);return notification}
export async function listNotifications(userId){if(useMongo){const rows=await Notification.find().sort({createdAt:-1}).limit(30).lean();return rows.map(row=>({...row,id:String(row._id),readBy:(row.readBy||[]).some(id=>String(id)===String(userId))}))}return localRead().notifications.slice(0,30).map(row=>({...row,id:String(row._id),readBy:(row.readBy||[]).some(id=>String(id)===String(userId))}))}
export async function markNotificationRead(notificationId,userId){if(useMongo){if(!mongoose.isValidObjectId(notificationId))return false;const row=await Notification.findByIdAndUpdate(notificationId,{$addToSet:{readBy:userId}},{new:true});return Boolean(row)}const db=localRead(),row=db.notifications.find(item=>String(item._id)===String(notificationId));if(!row)return false;row.readBy=[...new Set([...(row.readBy||[]),String(userId)])];localWrite(db);return true}
