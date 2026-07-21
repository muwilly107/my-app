import { useState } from "react";

const AddToCart = () => {
    //usestatehook
    const [num,setNum ]=useState(0)
    const [quantity,setQuantity] =useState(1)

    const pricePeritem = 45
    const taxRate =0.1
    
    const subTotal = pricePeritem * quantity
    const tax = subTotal * taxRate
    const grandTotal = subTotal + tax
    return (
        <div>
            <h1>Art component </h1>
            <button onClick={()=>setNum(num+1)}>Add 1</button>
            
            <p>count {num}</p>
            <h1>Shopping cart</h1>
            <button onClick={()=>setQuantity(quantity +1)}>Click to add item : quantity {quantity}</button>
            <p>The subTotal is {subTotal}</p>
            <p>The taxRate is {tax}</p>
            <p>The grandTotal is {grandTotal}</p>

        </div>
    )
}
export default AddToCart;