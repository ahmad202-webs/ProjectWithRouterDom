import React from 'react'
import Layout from './pages/layout'
import Home from './pages/home'
import About from './pages/about'
import Prize from './pages/prize'
import Project from './pages/project'
import Info from './pages/info'
import Work from './pages/work'

import {createBrowserRouter, RouterProvider} from "react-router-dom"

const App = () => {

  let router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element:<Home/>
        },
        {
          path: "/about",
          element:<About/>
        },
        {
          path: "/prize",
          element:<Prize/>
        },
        {
          path: "/project",
          element:<Project/>
        },
        {
          path: "/work",
          element:<Work/>
        },
        {
          path: "/info/:id",
          element:<Info/>
        }
      ]
    }
  ])

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  )
}

export default App
