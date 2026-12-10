import React, { useContext } from 'react'
import { bookcontext } from '../App';
import { useNavigate } from 'react-router-dom';

function Bookslot() { 
    const navigate=useNavigate();
    const{book,select,selectBook}=useContext(bookcontext)
    console.log(book);
   
    function view() {
        navigate("/Payment")
    }
    function addcart(book) {
        const exist=select.find((item)=>item.title === book.title)

        if (exist){
            const update=select.map((item)=>{
                if(item.title === book.title){
                    return{
                        ...item,quantity:item.quantity+1
                    }
                }
                return item
            })
            selectBook(update)
        }else{
            selectBook([...select,{...book,quantity:1}])
        }
        
    }

  return (
    <div className='bg-orange-900 ' >
        <button onClick={view} ><i className="fa-solid fa-cart-shopping">{select.length}</i></button>
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6'> 
        {Array.isArray(book) &&
            book.map((item)=>{
                

        const price = item.cover_width > 0 ? item.cover_width : 200;
        return(
                <div  className=' bg-white p-5 rounded-xl shadow-lg flex flex-col items-center gap-2' >
                <img src={`https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`} alt='img not available' width="200px" />
                <h3>Title : {item.title}</h3>
                <h3>Author : {item.author_name}</h3>
                <h3>Publish year : {item.first_publish_year}</h3>
                <h3>Available : {item.edition_count}</h3>
                
                    <h3>Price : {price}</h3>
                
               
                <button  className='bg-blue-600 text-white rounded p-4 m-4' onClick={()=>addcart(item)}>Add to cart</button>
                </div>  
        )    
        })
        }
        {/* <h3>{select}</h3> */}
        </div>
    </div>
  )
}
export default Bookslot