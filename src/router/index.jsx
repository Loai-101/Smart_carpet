import { lazy, Suspense } from 'react'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'
import { MainLayout } from '../layout/MainLayout'

const Home = lazy(() => import('../pages/Home'))
const Product = lazy(() => import('../pages/Product'))
const Order = lazy(() => import('../pages/Order'))
const Contact = lazy(() => import('../pages/Contact'))
const NotFound = lazy(() => import('../pages/NotFound'))

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/product', element: <Product /> },
      { path: '/order', element: <Order /> },
      { path: '/contact', element: <Contact /> },
    ],
  },
  { path: '*', element: <NotFound /> },
])

function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-sand-100">
      <div className="w-10 h-10 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
    </div>
  )
}

export function AppRouter() {
  return (
    <Suspense fallback={<PageLoader />}>
      <RouterProvider router={router} />
    </Suspense>
  )
}
