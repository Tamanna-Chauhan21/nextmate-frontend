import React, { useContext ,useState, useEffect } from 'react'
import './PlaceOrder.css'
import axios from "axios"
import { useNavigate } from "react-router-dom";
import { StoreContext } from '../../context/StoreContext'

const PlaceOrder = () => {
  const { getTotalCartAmount, token,food_list,cartItems,url } = useContext(StoreContext)
console.log("TOKEN:", token);
console.log("URL:", url);
console.log("FOOD LIST:", food_list);
console.log("CART ITEMS:", cartItems);


  const[data, setData]= useState({
    firstName:"",
    lastName:"",
    email:"",
    street:"",
    city:"",
    state:"",
    zipcode:"",
    country:"",
    phone:""
  })

  const onChangeHandler = (event)=>{
    const name= event.target.name;
    const value= event.target.value;
    setData(data=>({...data,[name]:value}))
  }

  const placeOrder = async (event) =>{
    console.log("Clicked");
    event.preventDefault();
    try{
     let orderItems=[];
     food_list?.forEach((item)=>{
      if (cartItems?.[item._id]>0) {
        let itemInfo = { ...item };
        itemInfo.quantity = cartItems[item._id];
        orderItems.push(itemInfo);
      }
     });
     let orderData= {
      address:data,
      items:orderItems,
      amount:getTotalCartAmount()+20,

     };
     //send data to api
     let response = await axios.post(url + "/api/order/place-order",orderData,{
  headers: {
    token: token,
    "Content-Type": "application/json"
  }
});
console.log("RESPONSE:", response.data);
     if (response.data.success) {
    window.location.replace(response.data.session_url);
} else {
    alert(response.data.message);
}
    }catch(error){
      console.log("ERROR:", error);
    }};
  useEffect(()=>{
    console.log(data);
  },[data])
const navigate= useNavigate();
  useEffect(()=>{
    if(!token){
      navigate('/cart')
    }else if(getTotalCartAmount()===0){
      navigate('/cart')
    }
  },[token])
  return (
    <form onSubmit={placeOrder} className='place-order'>
       {/* LEFT SIDE */}
      <div className='place-order-left'>
        <p className='title'>Delivery Information</p>
        <div className='multi-fields'>
          <input required name='firstName' onChange={onChangeHandler} value={data.firstName} type="text" placeholder='First Name'></input>
          <input required name='lastName' onChange={onChangeHandler} value={data.lastName} type="text" placeholder='Last Name'></input>
        </div>
        <input required name='email' onChange={onChangeHandler} value={data.email} type='email' placeholder='Enter your email'></input>
        <input required name='street' onChange={onChangeHandler} value={data.street} type='text' placeholder='Street'></input>
        <div className='multi-fields'>
          <input required name='city' onChange={onChangeHandler} value={data.city} type='text' placeholder='City'></input>
          <input required name='state' onChange={onChangeHandler} value={data.state} type='text' placeholder='State'></input>
        </div>
        <div className='multi-fields'>
          <input required name='zipcode' onChange={onChangeHandler} value={data.zipcode} type='text' placeholder='Zip'></input>
            <input required name='country' onChange={onChangeHandler} value={data.country} type='text' placeholder='Country'></input>
        </div>
         <input required name='phone' onChange={onChangeHandler} value={data.phone} type='text' placeholder='Phone'></input>
        </div>
       
          {/* RIGHT SIDE */}

        <div className='place-order-right'>
        <div className="cart-total">
            <h2>Cart Totals</h2>
            <div>
                <div className="cart-total-details">
                    <p>Subtotal</p>
                    <p>Rs.{getTotalCartAmount()}</p>

                </div>
                <hr />
                <div className="cart-total-details">
                    <p>Delivery Fee</p>
                    <p>{20}</p>
                </div>
                <hr />
                <div className="cart-total-details">
                    <b>Total</b>
                    <b>Rs.{getTotalCartAmount() +20}</b>
                </div>
                
            </div>
          <button type="button" onClick={placeOrder}>Proceed to Payment</button>
        </div>
      </div>

    </form>
  )
}

export default PlaceOrder
