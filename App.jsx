import { createContext, useEffect, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import axios from 'axios'
import { Route, Routes } from 'react-router-dom'
import Login from './component/Login'
import Bookdetails from './component/Bookdetails'
import Payment from './component/Payment'
import Bookslot from './component/Bookslot'

  export const bookcontext=createContext();
function App() {

  const [book, setBook] = useState(" ")
  const [select,selectBook]=useState([])
  const [name,setName]=useState(" ")
  const [price,setPrice]=useState(0)

  useEffect(()=>{
    axios.get("https://openlibrary.org/search.json?q=javascript&utm_source=chatgpt.com").
    then((res)=>{setBook(res.data.docs)
  })
},[])
  return (
    <>
    <bookcontext.Provider value={{book,setBook,name,setName,price,setPrice,select,selectBook}}>
    <Routes>

      <Route path='/' element={<Bookdetails/>}/>
      <Route path='/Login' element={<Login/>}/>
      <Route path='/Bookslot' element={<Bookslot/>}/>
      <Route path='/Payment' element={<Payment/>}/>
      </Routes>
      </bookcontext.Provider>
    </> 


  )
}

export default App
