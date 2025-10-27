import React, { useState } from "react";

function HamburgerMenu() {
  const categories = [
    { title: "New", items: ["All New", "New This Week", "New Dresses", "New Tops"] },
    { title: "Clothing", items: ["Dresses", "Tops", "Pants", "Skirts", "Jeans"] },
    { title: "Shoes", items: ["Heels", "Boots", "Flats", "Sneakers"] },
  ];

  const [openCategory, setOpenCategory] = useState(null);

  return (
    <div className="flex flex-col space-y-2">
      {categories.map((cat, idx) => (
        <div key={idx}>
          <h3
            className="font-semibold cursor-pointer flex justify-between items-center"
            onClick={() => setOpenCategory(openCategory === idx ? null : idx)}
          >
            {cat.title}
            <span>{openCategory === idx ? "▲" : "▼"}</span>
          </h3>
          <ul
            className={`overflow-hidden transition-all duration-300 ${
              openCategory === idx ? "max-h-96 mt-2" : "max-h-0"
            }`}
          >
            {cat.items.map((item, index) => (
              <li key={index} className="py-1 text-gray-700 hover:text-purple-700">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export default HamburgerMenu;
