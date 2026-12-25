import React from 'react';
import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import Layout from './components/Layout';
import PageTitle from './components/PageTitle';
import {ProgressProvider} from './Progress';
import {AuthProvider} from './Auth';
import {CatalogProvider} from './Catalog';
import {Chapter,Lesson} from './pages/Chapter';
import {CourseBrowser} from './pages/CourseBrowser';
import {CourseChapter} from './pages/CourseChapter';
import {Quiz} from './components/Quiz';
import {Document,Summary,Resources,Dashboard,Personal} from './pages/Resources';
import {Login} from './pages/Login';
import {Admin} from './pages/Admin';
import {StudyPlan} from './pages/StudyPlan';
import './styles/main.css';
createRoot(document.getElementById('root')).render(<BrowserRouter><PageTitle/><AuthProvider><CatalogProvider><ProgressProvider><Routes><Route path="/login" element={<Login/>}/><Route element={<Layout/>}><Route index element={<Dashboard/>}/><Route path="/courses" element={<CourseBrowser/>}/><Route path="/admin" element={<Admin/>}/><Route path="/chapter/4" element={<Chapter/>}/><Route path="/chapter/4/lesson/:id" element={<Lesson/>}/><Route path="/chapter/4/quiz/:id?" element={<Quiz/>}/><Route path="/chapter/4/summary" element={<Summary/>}/><Route path="/chapter/:chapterId/lesson/:lessonId" element={<CourseChapter/>}/><Route path="/chapter/:chapterId" element={<CourseChapter/>}/><Route path="/documents/:chapterId" element={<Document/>}/><Route path="/resources/:kind" element={<Resources/>}/><Route path="/plan" element={<StudyPlan/>}/><Route path="/progress" element={<Navigate to="/" replace/>}/><Route path="/saved" element={<Personal mode="Saved lessons"/>}/><Route path="*" element={<Navigate to="/"/>}/></Route></Routes></ProgressProvider></CatalogProvider></AuthProvider></BrowserRouter>);

