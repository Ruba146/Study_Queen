import React from 'react';
import {useLocation} from 'react-router-dom';
import {courses} from '../data/courses';
export default function PageTitle(){
 const {pathname}=useLocation(),chapter=Number(pathname.match(/^\/chapter\/(\d+)/)?.[1]||4),name=courses[String(chapter)]?.title||'Learning platform';
 React.useEffect(()=>{document.title='Study Queen · '+(pathname.includes('/question-bank/')?'Question bank':pathname.includes('/quiz')?'Quiz':pathname.includes('/lesson/')?name+' lesson':pathname.includes('/chapter/')?'Chapter '+chapter+': '+name:pathname==='/courses'?'Choose a course':name)},[pathname,name,chapter]);
 return null;
}
