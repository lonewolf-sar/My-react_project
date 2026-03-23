import React from 'react'
import { useState ,useEffect} from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

// import { FaFacebook } from 'react-icons/fa';
// import { FaInstagram } from 'react-icons/fa';
// import { FaTwitter } from 'react-icons/fa';








const GetProducts = () => {

  // initialize our hooks
  const[loading,setLoading]=useState("")
  const[error,setError]=useState("")
  const[products,setProducts]=useState([])
  const navigate=useNavigate()

  const image_url="http://joshuakarbolo.alwaysdata.net/static/images/"
  // function to fetch data from api
  const fetchProducts=async()=>{
    setLoading("Please wait as we retrieve your products")
    try {
    const response=await axios.get("http://joshuakarbolo.alwaysdata.net/api/getproductdetails")
    console.log("the response is",response);
    
    setProducts(response.data)
    setLoading("")
      
    } catch (error) {
      setLoading("")
      setError(error.message)
      
    }
    // calling our api

  

  }
  // end of function we call use effect
  useEffect(()=>{
    fetchProducts()
  },[])

  return (
    <div className='row'>

        <div className='about'>
            <div className='card-body'></div>
            <h2>Our Gifts Collection</h2>
            <p> <marquee behavior="" direction=""> <p><b className='btn btn-success'>EXPLORE OUR AMAZING PRODUCTS</b></p></marquee>Welcome to our giftglow shop! Explore our collection of unique and beautiful gifts for each occassion. We believe that our products are promising and attractive to you!!</p>

        </div><br />

        <h1 className='bg-danger'>Available Products</h1>

        <p className='text-warning'>{loading}</p>
        <p className='text-danger'>{error}</p>
        {/* calling .map to iterate through each item */}
        {products.map((product)=>(

       
        <div className='col-md-3 justify-content-center'>
          <div className='card shadow mt-5'>

            <img src={image_url+product.product_photo} alt= "cake" className='product_img mt-3' />
            <div className='card-body'>

              <h5 className='text-success'>{product.product_name}</h5>
              <p className='text-secondary'>{product.product_description}</p>
              <p className='text-info'>{product.product_cost}</p>
              <input type="button" className='btn btn-secondary w-100' value="Purchase Now" onClick={()=>navigate("/mpesa",{state:{product}})}/>
            

            </div>
            

          </div>
          

        </div> 
        
        
      ))}
      <div className='info-section'>
        <div className='abouts'>
            <h2>About Us</h2>
        <p>We provide unique and amazing gifts for every occassion !! Our mission is to help you celebrate every moment with the perfect gift</p>


        </div>
        <div className='contact'>
            <h2>Contact Us</h2>
            <p>Email:giftglow@gmail.com</p>
            <p>Phone: +254 759822913</p>

        {/* </div>
        <div className='Follow'>
          <h3>Follow Us</h3>
          <FaFacebook size={25} />
          <FaInstagram size={25} />
          <FaTwitter size={25} /> */}


        </div>
        </div> 
      
      <footer className='footer'>
        <p> @ 2026 GiftGlow.All rights reserved</p>

      </footer>

    </div>

        







  )
}

export default GetProducts



