import React from 'react';
import {useLocation} from 'react-router-dom';
import {courses} from '../data/courses';
import {getMachineLearningChapter} from '../data/machineLearning';
export default function PageTitle(){
 const {pathname}=useLocation(),chapter=Number(pathname.match(/^\/chapter\/(\d+)/)?.[1]||4),name=courses[String(chapter)]?.title||'Learning platform';
 const mlChapter=pathname.startsWith('/machine-learning/')?getMachineLearningChapter(pathname.split('/')[2]):null;
 React.useEffect(()=>{document.title='Study Queen · '+(pathname==='/'?'Learn with confidence':pathname==='/dashboard'?'Dashboard':pathname.includes('/question-bank/')?'Question bank':pathname.includes('/quiz')?'Quiz':pathname.includes('/machine-learning/')?(mlChapter?.title||'Machine Learning'):pathname==='/machine-learning'?'Machine Learning':pathname.includes('/lesson/')?name+' lesson':pathname.includes('/chapter/')?'Chapter '+chapter+': '+name:pathname==='/courses'?'Choose a course':name)},[pathname,name,chapter,mlChapter]);
 return null;
}
