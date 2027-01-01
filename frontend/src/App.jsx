import { Route, Routes } from 'react-router-dom'
import { useUser } from '@clerk/react'
import './App.css'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import ProblemsPage from './pages/ProblemsPage'
import {Toaster} from "react-hot-toast"

function App() {
  const { isLoaded, isSignedIn } = useUser()

  if (!isLoaded) {
    return null
  }

  return (
    <>
    <Routes>
      <Route
        path="/"
        element={isSignedIn ? <HomePage /> : <LoginPage />}
      />
      <Route
        path="/home"
        element={isSignedIn ? <HomePage /> : <LoginPage />}
      />
      <Route
        path="/problems"
        element={isSignedIn ? <ProblemsPage /> : <LoginPage />}
      />
    </Routes>
    <Toaster toastOptions={{duration:3000}}/>
    </>
  )
}

export default App