import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Route, Routes } from 'react-router-dom'
import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './styles.css'
import Header from './components/Header'
import Home from './pages/Home'
import TermPage from './pages/TermPage'
import ProfilePage from './pages/ProfilePage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Header />
      <Routes>
        <Route path="/term/:id" element={<TermPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </HashRouter>
  </StrictMode>,
)
