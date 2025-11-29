import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { ReminderProvider } from './context/ReminderContext.jsx'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ReminderProvider>
      <App />
    </ReminderProvider>
  </React.StrictMode>,
)
