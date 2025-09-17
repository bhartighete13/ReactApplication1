import React from 'react'
import { useParams } from 'react-router-dom'
import { ProductsInfo } from './ProductsInfo';
import { Link } from 'react-router-dom';
// export const SingleProduct = ({item}) => {
export const SingleProduct = () => {

var {productId}=useParams();
var item= ProductsInfo.find((product)=>{
  return product.id===parseInt(productId);
})
return (
    <div>
    <h3>ID:{item.id}</h3>
    <h3>Name:{item.name}</h3>
    <h3>Price:{item.price}</h3>
    <img style={{width:"200px",height:"150px"}}
    src={item.image} alt="not found"/>
    <Link to="/products">Go To Products</Link>
</div>
  )
}
