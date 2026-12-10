import React, { useContext } from 'react'
import { bookcontext } from '../App'

function Payment() {
  const{select,selectBook,price,setPrice}=useContext(bookcontext)

  // // console.log(select);
  // function plus(item) {
  //   selectBook([...select,item])
  // }
  // function minus(item) {
  //    selectBook([...select,remove.item])
  // }
    const grandtotal=select.reduce((total,item)=>{
        const price1 = item.cover_width > 0 ? item.cover_width : 200;
        return total+(price1*item.quantity)

    },0)
  
  return (
    <div>

      {
        select.map((item)=>{
           const price1 = item.cover_width > 0 ? item.cover_width : 200;
        
          return(
          <div>
           <img src={`https://covers.openlibrary.org/b/id/${item.cover_i}-M.jpg`} alt='img not available' width="200px" />
                <h3>Title : {item.title}</h3>
                <h3>Author : {item.author_name}</h3>
                <h3>Quantity : {item.quantity}</h3>
                <h3>Price :{price1*item.quantity}</h3>
                {/* <span><button onClick={()=>plus(item)}>+</button><button onClick={()=>minus(item)}>-</button><button onClick={()=>remove(item)}>Remove</button></span> */}
                </div>

         ) })
      }
      <h3>Total:{grandtotal}</h3>

    </div>
  )
}

export default Payment