import { Route, Routes } from 'react-router'
import Home from './components/Home/Home'
import Navbar from './components/Navbar/Navbar'
import SignUpForm from './components/SignUpForm/SignUpForm'

function App() {
  return (
    <div>
      <Navbar />
      <h1>Hello, friend</h1>
      <Routes>
        <Route path='/sign-up' element={<SignUpForm />} />
        <Route path='/home' element={<Home />} />
      </Routes>
    </div>
  )
}

export default App