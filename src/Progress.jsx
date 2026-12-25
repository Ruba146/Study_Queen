import React,{createContext,useContext,useEffect,useState} from 'react';
import {lessons} from './data/lessons';
import {api} from './api';
import {useAuth} from './Auth';
const Context=createContext(null),blank=()=>({done:[],scores:[],saved:[],last:3,currentChapter:4,completedByChapter:{4:[],5:[],6:[]},plan:[],weeklyGoal:180});
export function ProgressProvider({children}){const {user}=useAuth(),[state,setState]=useState(blank),[loading,setLoading]=useState(false);useEffect(()=>{if(!user){setState(blank());return}let live=true;setLoading(true);api('/progress').then(data=>{if(live)setState({...blank(),...data,completedByChapter:{...blank().completedByChapter,...data.completedByChapter}})}).catch(()=>{if(live)setState(blank())}).finally(()=>{if(live)setLoading(false)});return()=>{live=false}},[user?.id]);function update(patch){setState(prev=>{const next={...prev,...(typeof patch==='function'?patch(prev):patch)};if(user)api('/progress',{method:'PUT',body:next}).catch(()=>{});return next})}return <Context.Provider value={{...state,update,total:lessons.length,loading}}>{children}</Context.Provider>}
export const useProgress=()=>useContext(Context);
