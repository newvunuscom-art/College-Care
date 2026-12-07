
import './App.css'
import { Routes , Route } from 'react-router-dom'
import Register from './pages/auth/register'
import Login from './pages/auth/login'
import Homepage from './pages/public/homepage'

function App() {

  return (
    <>
    
      <Routes>
        <Route path='/' element={<Homepage/>}></Route>
        <Route path='/auth/register' element={<Register/>}></Route>
        <Route path='/auth/login' element={<Login/>}></Route>
      </Routes>
    </>
  )
}

export default App
