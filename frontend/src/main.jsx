import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import UserContext from './context/UserContext.jsx'
import { ToastContainer } from 'react-toastify'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <ToastContainer position="top-center" autoClose={1500} />
    <UserContext>
      <App />
    </UserContext>
  </BrowserRouter>
)
