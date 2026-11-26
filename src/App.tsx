import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import ProtectedLayout from './components/ProtectedLayout'
import AuthPage from './pages/AuthPage'
import LocationsPage from './pages/LocationsPage'
import LocationDetailPage from './pages/LocationDetailPage'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<AuthPage key="register" register />} />
        <Route path="/login" element={<AuthPage key="login" />} />
        <Route element={<ProtectedLayout />}>
          <Route path="/locations" element={<LocationsPage />} />
          <Route path="/locations/:id" element={<LocationDetailPage />} />
        </Route>
        <Route path="*" element={<Navigate to="/locations" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
