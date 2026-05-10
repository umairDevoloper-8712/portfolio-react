import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import React from 'react'
import Layout from './Layout'
import './index.css'
import Skil from './component/skil/Skil'
import Portfolio from './component/portfolio/Portfolio'
import Contact from './component/contact/Contact'

import { createBrowserRouter, RouterProvider } from 'react-router-dom'




const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [

      {
        path: "skil",
        element: <Skil />
      },
      {
        path: "portfolio",
        element: <Portfolio />
      },
      {
        path: "contact",
        element: <Contact />
      }
    ]
  }


])

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <RouterProvider router={router}>

    </RouterProvider>


  </StrictMode>,
)
