
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import DashboardPage from './pages/DashboardPage'
import PetFormPage from './pages/PetFormPage'
import AdminPage from './pages/AdminPage'
import AboutPage from './pages/AboutPage'
import ProtectedRoute from './components/ProtectedRoute'
import AdminRoute from './components/AdminRoute'
import BreedsGuidePage from './pages/BreedsGuidePage'

const router = createBrowserRouter([
  {
    element: <Layout/>,
    children: [
      { path: '/', element: <HomePage/> },
      { path: '/breeds-guide', element: <BreedsGuidePage/> },
      { path: '/about', element: <AboutPage/> },
      { path: '/login', element: <LoginPage/> },
      { path: '/register', element: <RegisterPage/> },
      {
        element: <ProtectedRoute/>,
        children: [
          { path: '/dashboard', element: <DashboardPage/> },
          { path: '/pets/new', element: <PetFormPage/> },
          { path: '/pets/:id/edit', element: <PetFormPage/> },
        ]
      },
      {
        element: <AdminRoute/>,
        children: [
          { path: '/admin', element: <AdminPage/> }
        ]
      }
    ]
  }
])

export default function App(){ return <RouterProvider router={router}/> }
