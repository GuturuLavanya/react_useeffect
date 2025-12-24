import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
import Counterapp, { Toggle } from './components/functionalbasedcomponent/counter.jsx'
// import Counter from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <Counterapp /> */}
    <Toggle />
  </StrictMode>,
)
