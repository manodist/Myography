import './App.css'
import Layout from './components/Layout'
import LoginPage from './pages/LoginPage'
import EntryPage from './pages/EntryPage'
import RegisterPage from './pages/RegisterPage'
import AnalysisPage from './pages/AnalysisPage'
import StoryPage from './pages/StoryPage'
import ArchivePage from './pages/ArchivePage'
import AbilityPage from './pages/AbilityPage'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/entry" element={<EntryPage />} />
          <Route path="/analysis" element={<AnalysisPage />} />
          <Route path="/story" element={<StoryPage />} />
          <Route path="/archive" element={<ArchivePage />} />
          <Route path="/ability" element={<AbilityPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App
