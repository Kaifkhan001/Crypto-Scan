import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Toaster } from 'sonner'
import { AppProvider } from './utils/AppProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppProvider>
    <Toaster position='top-right' theme='dark'/>
    <App />
    </AppProvider>
  </StrictMode>,
)
