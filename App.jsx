import './App.css'
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from './Home';
import About from './About';


const router = createBrowserRouter([

  {
    path:"/",
    element:
    <div>
      <Home/>
    </div>
  },

  {
    path:"/about",
    element:
    <div>
      <About/>
    </div>
  }
])




function App() {

  return (
    <div>
    <RouterProvider router={router} />
    </div>
  
  )
}

export default App
