



import Arrivals from "../Arrivals"
import Form from "../Form"
import Products from "../Products"

import ShopBannar from "./ShopBannar"
import ShopPagination from "./ShopPagination"

const Shop = () => {
  return (
   <div>
    <ShopBannar/>
   <Products/>
<Arrivals/>
    <ShopPagination/>
  <Form/>
   </div>
  )
}

export default Shop