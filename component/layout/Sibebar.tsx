import React from "react";
import Image from "next/image";

const categories = ["Account", "New", "T-Shirt", "Tops-Jersyes", "Sweatshirts"];
const footerItems = [
  "Instagram",
  "Newsletters",
  "Shiping Policy",
  "Terms of Policy",
];

const Sibebar = () => {
  return (
    <div className="w-full flex flex-col gap-6">
      <Image
        src="/assets/CRTZ Alcatraz Logo.webp"
        alt="File"
        width={100}
        height={100}
      />

      <ul>
        {categories.map((category) => (
          <li key={category}>{category}</li>
        ))}
      </ul>

      <ul>
        {footerItems.map((footerItem) => (
          <li key={footerItem}>{footerItem}</li>
        ))}
      </ul>
    </div>
  );
};

export default Sibebar;
