// import './App.css';
// // import Firstcomp from './propsContainer/Firstcomp';
// // import Secondcomp from './propsContainer/Secondcomp';
// // import Thirdcomp from './propsContainer/Thirdcomp';
// // import Fourthcomp from './propsContainer/Fourthcomp';
// import Products from './propsContainer/Products';

// function App() {

//   // const user={
//   //   name:"Shiva",
//   //   city:"Hyderabad",
//   //   area:"Kondapur"
//   // }

//   // const examplecarObject = {
//   //   model:"Maruthi",
//   //   year:2022,
//   //   dealer:"Nixon",
//   //   color:"Red"
//   // }

//   const images ={
//     image1:"https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
//     image2:"https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
//     image3:"https://images.pexels.com/photos/6327226/pexels-photo-6327226.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260",
//     image4:"https://c.pxhere.com/photos/56/07/promotional_products_promotional_items_promo_gifts_promo_items_promotional_gifts_aiia_promo_gifts_duality-893149.jpg!d",
//     image5:"https://images.pexels.com/photos/5808504/pexels-photo-5808504.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260"
//   }
//   return (
//     <div >
//       {/* <Firstcomp name={user.name}/>
//       <Secondcomp name={user.city}/>
//       <Thirdcomp name={user.area}/>
//       <Fourthcomp car={examplecarObject}/> */}
//       <Products productcard={images}/>
//     </div>
//   );
// }

// export default App;
import React from "react";
import Productcard from "./propsContainer/Productcard";
import "./App.css";
import {useState} from "react";
import {Routes,Route} from "react-router-dom";
import Navbar from "./Navbar";
import About from "./About";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const products = [
    {
      id: 1,
      title: "Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 2,
      title: "Laptop",
      price: 45999,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      id: 3,
      title: "Cosmetics Kit",
      price: 999,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    },
    {
      id: 4,
      title: "Headphones",
      price: 499,
      image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 5,
      title: "Laptop",
      price: 5999,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      id: 6,
      title: "Cosmetics Kit",
      price: 299,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    },
    {
      id: 7,
      title: "Headphones",
      price: 1999,
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 8,
      title: "Laptop",
      price: 45999,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      id: 9,
      title: "Cosmetics Kit",
      price: 999,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    },
    {
      id: 10,
      title: "Headphones",
      price: 499,
      image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
      id: 11,
      title: "Laptop",
      price: 5999,
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853"
    },
    {
      id: 12,
      title: "Cosmetics Kit",
      price: 299,
      image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9"
    }
  ];
  const filteredProducts = products.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={
    <div className="container">
      <h1>My Products</h1>
      <input
        type="text"
        placeholder="Search product..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-bar"
      />

      {/* <div className="product-grid">
        {products.map((item) => (
          <Productcard
            key={item.id}
            title={item.title}
            price={item.price}
            image={item.image}
          />
        ))}
      </div> */}
      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => (
            <Productcard
              key={item.id}
              title={item.title}
              price={item.price}
              image={item.image}
            />
          ))
        ) : (
          <p>No products found</p>
        )}
      </div>
    </div>
    }
    />
    <Route path="/about" element={<About />} />
    </Routes>
    </>
  );
}

export default App;