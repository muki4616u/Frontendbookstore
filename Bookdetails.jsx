import React, { useContext } from 'react'
import { bookcontext } from '../App';
import { useNavigate } from 'react-router-dom';

function Bookdetails() {
    const navigate=useNavigate();
    const{book}=useContext(bookcontext)
    console.log(book);
    function login() {
        navigate("/Login")
    }
    function view() {
        navigate("/Payment")
    }
  return (
    <div className='bg-orange-700 ' >
        <header className='bg-blue-400'>
            <button onClick={login}><i className="fa-regular fa-user"></i></button>
            
        </header>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6'> 
        {Array.isArray(book) &&
            book.map((item)=>{
        return(
                <div  className=' bg-white p-5 rounded-xl shadow-lg flex flex-col items-center gap-2' >
                <img src={`https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`} alt='img not available' width="200px" />
                <h3>Title : {item.title}</h3>
                </div>  
        )    
        })
        }
        </div>
    </div>
  )
}

export default Bookdetails