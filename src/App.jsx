import React, { useContext, useState } from "react";
import ProductCard from "./component/ProductCard";
import Modal from "./component/Model";
import Navbar from "./component/Navbar";
import { MyStore } from "./context/MyContext";

const App = () => {
  let { toggle } = useContext(MyStore);
  const [products, setProducts] = useState([
    {
      id: 1,
      imgUrl: "https://plus.unsplash.com/premium_photo-1690338237128-b32fedb44d55?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Y290dGVuJTIwdHNoaXJ0fGVufDB8fDB8fHww",
      title: "Cotton T-Shirt",
      price: 65.99,
      ratings: 4.5,
    },
    {
      id: 2,
      imgUrl: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8UnVubmluZyUyMFNob2VzfGVufDB8fDB8fHww",
      title: "Running Shoes",
      price: 79.99,
      ratings: 4.2,
    },
    {
      id: 3,
      imgUrl: "https://images.unsplash.com/photo-1671764673184-740ebf2cd637?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Q2xhc3NpYyUyMEJhY2twYWNrfGVufDB8fDB8fHww",
      title: "Classic Backpack",
      price: 39.49,
      ratings: 4.1,
    },
    {
      id: 4,
      imgUrl: "https://images.unsplash.com/photo-1752646598110-d8a29a2627ae?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8TWVuJ3MlMjBXcmlzdHdhdGNofGVufDB8fDB8fHww",
      title: "Men's Wristwatch",
      price: 120.0,
      ratings: 3.8,
    },
    {
      id: 5,
      imgUrl: "https://images.unsplash.com/photo-1675798828657-f0b17e737071?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjB8fFNwb3J0cyUyMFN1bmdsYXNzZXN8ZW58MHx8MHx8fDA%3D",
      title: "Sports Sunglasses",
      price: 25.75,
      ratings: 4.4,
    },
    {
      id: 6,
      imgUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8d2lyZWxlc3MlMjBoZWFkcGhvbmVzfGVufDB8fDB8fHww",
      title: "wireless headphones",
      price: 14.99,
      ratings: 4.0,
    },
    {
      id: 7,
      imgUrl: "https://images.unsplash.com/photo-1582978571763-2d039e56f0c3?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8Qmx1ZXRvb3RoJTIwU3BlYWtlcnxlbnwwfHwwfHx8MA%3D%3D",
      title: "Bluetooth Speaker",
      price: 42.0,
      ratings: 4.7,
    },
    {
      id: 8,
      imgUrl: "https://images.unsplash.com/photo-1602638034367-26c55969967c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fExlYXRoZXIlMjBXYWxsZXR8ZW58MHx8MHx8fDA%3D",
      title: "Leather Wallet",
      price: 29.99,
      ratings: 3.9,
    },
    {
      id: 9,
      imgUrl: "https://images.unsplash.com/photo-1577819671984-124b026a81ed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fENlcmFtaWMlMjBNdWd8ZW58MHx8MHx8fDA%3D",
      title: "Ceramic Mug",
      price: 11.7,
      ratings: 4.2,
    },
    {
      id: 10,
      imgUrl: "https://images.unsplash.com/photo-1591291621060-89264efbeaed?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fCUyMllvZ2ElMjBNYXR8ZW58MHx8MHx8fDA%3D",
      title: "Yoga Mat",
      price: 20.0,
      ratings: 4.3,
    },
    {
      id: 11,
      imgUrl: "https://images.unsplash.com/photo-1673259047708-c6fedc038088?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fFN0eWxpc2glMjBTbmVha2Vyc3xlbnwwfHwwfHx8MA%3D%3D",
      title: "Stylish Sneakers",
      price: 55.49,
      ratings: 4.6,
    },
    {
      id: 12,
      imgUrl: "https://plus.unsplash.com/premium_photo-1677657419521-cff414041271?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8JTIyVHJhdmVsJTIwU3VpdGNhc2UlMjIlMkN8ZW58MHx8MHx8fDA%3D",
      title: "Travel Suitcase",
      price: 145.0,
      ratings: 4.1,
    },
    {
      id: 13,
      imgUrl: "https://plus.unsplash.com/premium_photo-1703369352413-4c5a3938aa56?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8JTIyU2xpbSUyMEplYW5zfGVufDB8fDB8fHww",
      title: "Slim Jeans",
      price: 49.99,
      ratings: 3.7,
    },
    {
      id: 14,
      imgUrl: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8U21hcnQlMjBXYXRjaHxlbnwwfHwwfHx8MA%3D%3D",
      title: "Smart Watch",
      price: 89.99,
      ratings: 4.3,
    },
    {
      id: 15,
      imgUrl: "https://plus.unsplash.com/premium_photo-1664544673684-23dcf303d612?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fE1ha2V1cCUyMEtpdHxlbnwwfHwwfHx8MA%3D%3D",
      title: "Makeup Kit",
      price: 37.5,
      ratings: 4.4,
    },
    {
      id: 16,
      imgUrl: "https://images.unsplash.com/photo-1685328403732-64be6bb9d112?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Q290dG9uJTIwSG9vZGllfGVufDB8fDB8fHww",
      title: "Cotton Hoodie",
      price: 33.2,
      ratings: 4.2,
    },
    {
      id: 17,
      imgUrl: "https://images.unsplash.com/photo-1698244244114-b0eb90869056?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8Qmx1ZXRvb3RoJTIwRWFyYnVkc3xlbnwwfHwwfHx8MA%3D%3D",
      title: "Bluetooth Earbuds",
      price: 44.18,
      ratings: 4.5,
    },
    {
      id: 18,
      imgUrl: "https://images.unsplash.com/photo-1534233650908-b471f2350922?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bGVhdGhlciUyMGJvb3RzfGVufDB8fDB8fHww",
      title: "Leather Boots",
      price: 92.0,
      ratings: 4.0,
    },
    {
      id: 19,
      imgUrl: "https://plus.unsplash.com/premium_photo-1705169612225-c7f9e87430f4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8JTIyRGVzayUyMExhbXAlMjJ8ZW58MHx8MHx8fDA%3D",
      title: "Desk Lamp",
      price: 22.5,
      ratings: 3.9,
    },
    {
      id: 20,
      imgUrl: "https://images.unsplash.com/photo-1576243345690-4e4b79b63288?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Rml0bmVzcyUyMFRyYWNrZXJ8ZW58MHx8MHx8fDA%3D",
      title: "Fitness Tracker",
      price: 60.0,
      ratings: 4.2,
    },
  ]);

  return (
    <div className="min-h-screen w-full p-4 flex flex-col gap-4">
      <Navbar />
      <div className="flex flex-wrap gap-4">
        {products.map((elem) => {
          return <ProductCard key={elem.id} elem={elem} />;
        })}
      </div>

      {toggle ? <Modal /> : ""}
    </div>
  );
};

export default App;


















// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//   <div></div>
//   )
// }

// export default App

// import { useState } from 'react';
// const App =()=>{
//   console.log("rendering..");
//   let [count, setCount ] = useState(10);

//   return{
//     <div>
//     <h1>count -{count}</h1>
//     <button> onClick={()=> setCount(count +1)}>incre+</button>
//     </div>
//   };
  
// };
// export default App;


































