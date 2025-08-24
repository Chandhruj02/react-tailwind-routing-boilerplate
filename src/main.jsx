import { StrictMode } from 'react'
import { RouterProvider } from "react-router-dom";
import { createRoot } from 'react-dom/client'
import './index.css'
import Spinner from "./components/Spinner";
import MainRoutes from './routes/MainRoutes';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={MainRoutes} fallbackElement={<Spinner />} />
  </StrictMode>,
)
