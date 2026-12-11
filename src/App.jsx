import { Navigate, Route, Routes } from 'react-router-dom'
import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import AboutPage from './pages/AboutPage.jsx'
import CurriculumPage from './pages/CurriculumPage.jsx'
import HomePage from './pages/HomePage.jsx'
import LessonPage from './pages/LessonPage.jsx'
import OverviewPage from './pages/OverviewPage.jsx'
import ProgressPage from './pages/ProgressPage.jsx'
import ProjectsPage from './pages/ProjectsPage.jsx'
import QuizPage from './pages/QuizPage.jsx'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/overview" element={<OverviewPage />} />
          <Route path="/curriculum" element={<CurriculumPage />} />
          <Route path="/lesson/:lessonId" element={<LessonPage />} />
          <Route path="/quizzes" element={<QuizPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/progress" element={<ProgressPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
