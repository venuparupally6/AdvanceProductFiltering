import { useState } from 'react';
import Nav from './Navigation/Nav';
import Products from './Products/Products';
import Recommended from './Recommended/Recommended';
import Sidebar from './Sidebar/Sidebar';
import Card from './components/Card';

//data
import data from './db/data';
import './index.css';

const App = () => {

  const [selectedCategory, setSelectedCategory] = useState(null);

  //input entering filter
  const [query,setQuery] = useState("");

  const handleInputChange = (e)=>{
    setQuery(e.target.value);
  }

const filteredItems = data.filter( p => 
  p.title.toLocaleLowerCase().indexOf(query.toLocaleLowerCase()) !== -1 );


  // radio filtering 
  const handleChange = (e)=>{
    setSelectedCategory(e.target.value);
  }

  //buttons filter
  const handleClick = (e)=>{
    setSelectedCategory(e.target.value);
  }

  function filteredData(data, selected, query){
    let filteredProducts = data;

    //filtering input items
    if(query){
      filteredProducts = filteredItems;
    }

    if(selected){
      filteredProducts = filteredProducts.filter(({category, color,company, newPrice, title})=>
          category === selected ||
          color === selected ||
          company === selected ||
          newPrice === selected ||
          title === selected
      );
    }
     
    return filteredProducts.map(
       ({ img, title, star, reviews, prevPrice, newPrice }) => (
        <Card
          key={Math.random()}
          img={img}
          title={title}
          star={star}
          reviews={reviews}
          prevPrice={prevPrice}
          newPrice={newPrice}
        />
      )
    );
  }

  const result = filteredData(data, selectedCategory, query);

  return (
   <>
   <Sidebar handleChange={handleChange}/>
   <Nav query={query} handleInputChange={handleInputChange}/>
   <Recommended handleClick={handleClick}/>
   <Products result={result}/>
   </>
  )
}

export default App
