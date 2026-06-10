import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import Platform from './Pages/Platform'
import Features from './Pages/Features'
import Company from './Pages/Company'
import Pilot from './Pages/Pilot'
import Contact from './Pages/Contact'

const App = () => {


  const router=createBrowserRouter([
    {
      path:"/",
      element:<AppLayout/>,
      errorElement:<ErrorPage/>,
      children:[
        {
          path:"/",
          element:<Home/>
        }, 
        {
          path:"/platform",
          element:<Platform/>
        }, 
        {
          path:"/features",
          element:<Features/>
        }, 
        {
          path:"/company",
          element:<Company/>
        }, 
        {
          path:"/pilot",
          element:<Pilot/>
        }, 
        {
          path:"/contact",
          element:<Contact/>
        }, 


      ]
    }
  ])

  
  return (
    <div>
      <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App