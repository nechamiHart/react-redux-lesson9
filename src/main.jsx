import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import SettingContextProvider from './context/SettingContext.jsx'

createRoot(document.getElementById('root')).render(
  <SettingContextProvider>
    <App />
  </SettingContextProvider>
)
