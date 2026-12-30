import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import LoginForm from './pages/LoginPage'
import SearchFilter from './pages/FilterPage'
import AppRoutes from './routes/RoutePage'
import { ThemeProvider } from "@mui/material/styles";
import { centralTheme } from './themes/centraltheme';
import { BrowserRouter } from 'react-router-dom'

function App() {
  const [count, setCount] = useState(0)

  const {results, setResults} = useState([])

  return (
    <>
  <ThemeProvider theme={centralTheme}>
      <section>
  
      
     <AppRoutes />

    

      </section>
      </ThemeProvider>
    </>
  )
}

export default App
