import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import App from './App.jsx'
import Root from './Layout/Root.jsx';
import About from './Components/Pages/About/About.jsx';
import Blog from './Components/Pages/Blog/Blog.jsx';
import Contact from './Components/Pages/Contact/Contact.jsx';
import Product from './Components/Pages/Product/Product.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    children: [
      { index: true, 
        element: <App /> },
      { path: "/about", 
        element:  <About /> },
      { path: "/blog", 
        element:  <Blog /> },
      { path: "/contact", 
        element:  <Contact /> },
      { path: "//product", 
        element:  <Product /> },
    ],
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />,
  </StrictMode>,
)
