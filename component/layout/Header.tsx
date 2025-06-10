import React from 'react'
import { RiSearchLine } from "react-icons/ri";
import { LiaShoppingCartSolid } from "react-icons/lia";

const Header = () => {
  return (
    <div className=" w-full flex justify-end gap-4 text-white">
            <div className="border flex items-center gap-2 px-3 rounded-full">
              <RiSearchLine />
              <input
                placeholder="Search ..."
                className="outline-none border-none"
              />
            </div>
            <div className="flex items-center gap-1 rounded-full">
              <LiaShoppingCartSolid />
              <p>Cart</p>
              <p>(3)</p>
            </div>
            <p>Checkout</p>
          </div>
  )
}

export default Header