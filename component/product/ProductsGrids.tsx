import React from "react";
import ProductsCard from "@/component/product/ProductsCard";
import { Products } from "@/data/Products";

const ProductsGrids = () => {
  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
      {Products.map((product, index) => (
        <ProductsCard
          key={index}
          id={index}
          image={product.image}
          name={product.name}
          color={product.color}
          price={product.price}
        />
      ))}
    </div>
  );
};

export default ProductsGrids;
