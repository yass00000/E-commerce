import React from 'react'
import { useDispatch } from 'react-redux'
import { addProductPanier } from '../redux/slices/PanierSlice'
import "./productcard.css"
import Button from 'react-bootstrap/Button'

const ProductCard = ({product}) => {
  const dispatch= useDispatch()
  return (
    <div className='cont'>
      <div className="card">
  <div className="imgBox">
    <img width="10%"
      src={product.poster}
      alt="mouse corsair"
      className="mouse"
    />
  </div>
  <div className="contentBox">
    <h3>{product.title}</h3>
    {/* <p>{product.description}</p> */}
    <h2 className="price">
     {product.price} DT
    </h2>
    <Button href="#" onClick={()=>{dispatch(addProductPanier(product))}} className="buy">
      Buy Now
    </Button>
  </div>
</div>


    </div>
  )
}

export default ProductCard
