import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Blog from './pages/Blog.jsx'
import Contacts from './pages/Contacts.jsx'
import Courses from './pages/Courses.jsx'
import Events from './pages/Events.jsx'

const router = createBrowserRouter ([
{
  path:"/",
  element:<App/>,
  children:[
    {
      path:"",
      element:<Home/>
    },
    
    {
      path:"/about",
      element:<About/>
    },
      
    {
      path:"/blog",
      element:<Blog/>
    },
      
    {
      path:"/contacts",
      element:<Contacts/>
    },
      
    {
      path:"/courses",
      element:<Courses/>
    },
      
    {
      path:"/events",
      element:<Events/>
    },
  ]
}

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
<RouterProvider router={router} />
  </StrictMode>,
)
