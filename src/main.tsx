import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import 'normalize.css'
import './index.css'
import { HabitApp } from './HabitApp'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HabitApp />
  </StrictMode>,
)
