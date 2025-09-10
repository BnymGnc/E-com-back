import React from 'react'
import AddCategory from '../Components/AddCategory'
import AddProduct from '../components/AddProduct'
import AddRole from '../Components/AddRole'
import DeleteCategory from '../Components/DeleteCategory'
import DeleteProduct from '../Components/DeleteProduct'
import DeleteRole from '../Components/DeleteRole'

function Admin() {
  return (
  <div className='container '>
    <div>
      <AddCategory></AddCategory>
      <AddProduct></AddProduct>
      <AddRole></AddRole>
      </div><div>
      <DeleteCategory></DeleteCategory>
      <DeleteProduct></DeleteProduct>
      <DeleteRole></DeleteRole>
    </div>
  </div>
  )
}

export default Admin