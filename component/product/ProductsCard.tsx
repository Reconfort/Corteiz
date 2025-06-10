import React, { FC } from "react";
import Image from "next/image";
import Link from "next/link";

interface ProductsCardProps {
  id: number
  image: string;
  name: string;
  color: string;
  price: number;
}

const ProductsCard: FC<ProductsCardProps> = ({ id, image, name, color, price }) => {
  return (
    <Link
      href={`/${id}`}
      className="w-full text-sm text-white flex flex-col justify-center items-center"
    >
      <Image
        src={`/assets/${image}.webp`}
        alt="Images "
        width={200}
        height={320}
      />
      <h2>
        {name} [{color}]
      </h2>
      <h3>£{price}.00</h3>
    </Link>
  );
};

export default ProductsCard;
