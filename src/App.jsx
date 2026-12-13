import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import CelebrationToast from './components/common/CelebrationToast.jsx'
import Footer from './components/layout/Footer.jsx'
import Navbar from './components/layout/Navbar.jsx'
import { useLanguage } from './context/languageContext.js'

const AboutPage = lazy(() => import('./pages/AboutPage.jsx'))
const CurriculumPage = lazy(() => import('./pages/CurriculumPage.jsx'))
const HomePage = lazy(() => import('./pages/HomePage.jsx'))
const LessonPage = lazy(() => import('./pages/LessonPage.jsx'))
const OverviewPage = lazy(() => import('./pages/OverviewPage.jsx'))
const ProgressPage = lazy(() => import('./pages/ProgressPage.jsx'))
const ProjectsPage = lazy(() => import('./pages/ProjectsPage.jsx'))
const QuizPage = lazy(() => import('./pages/QuizPage.jsx'))
const NotFoundPage = lazy(() => import('./pages/NotFoundPage.jsx'))

function App() {
  const { ui } = useLanguage()

  return (
    <>
      <a className="skip-link" href="#main-content">{ui.skipToContent}</a>
      <Navbar />
      <main id="main-content" tabIndex="-1">
        <Suspense
          fallback={(
            <div className="container section route-loading" role="status">
              {ui.loading}
            </div>
          )}
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/overview" element={<OverviewPage />} />
            <Route path="/curriculum" element={<CurriculumPage />} />
            <Route path="/lesson/:lessonId" element={<LessonPage />} />
            <Route path="/quizzes" element={<QuizPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/progress" element={<ProgressPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <CelebrationToast />
    </>
  )
}

export default App
