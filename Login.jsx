import React, { useContext, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { bookcontext } from '../App';

function Login() {
    const navigate=useNavigate();
    const {setName}=useContext(bookcontext)
    const names=useRef()
    useEffect(()=>{
        names.current.focus()
    },[])
    function checkname() {
       const tem=names.current.value;
        if(tem){
            navigate('/Bookslot')
            setName(names.current.value)
        }else{
            alert("Enter your details!!")
            names.current.focus()
        }
    }
  return (
    <div className=' mt-20 w-1/3 mx-auto border-2 h-100 flex flex-col justify-center items-center gap-2 rounded-xl shadow-lg'>
        <input className='border-1 p-2' type="number" placeholder='Enter your number ' ref={names} /><br />
        <input  className='border-1 p-2'type="password" placeholder='Enter password '/>
        <button className='bg-green-200 p-2 rounded' onClick={checkname}>Next</button>

    </div>
  )
}

export default Login