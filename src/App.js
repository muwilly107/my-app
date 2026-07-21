import logo from './logo.svg';
import './App.css';
import MyFirstComponent from './components/MyFirstComponent';
import MySecondComponent from './components/MySecondComponent';
import MyThirdComponent from './components/MyThirdComponent';
import MyFourthComponent from './components/MyFourthComponent';
import AddToCart from './components/AddToCart';
import { BrowserRouter, Route, Routes,Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
    
    <div className="App">
      <h1>poointbreak</h1>
      <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptates, et?</p>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates, et?</p>
      {/* user navigations */}
      <Link to="/" className='navlinks'>Go to my first component</Link>
      <Link to="/second" className='navlinks'>Go to my second component</Link>
      <Link to="/third" className='navlinks'>Go to my third component</Link>
      <Link to="/fourth" className='navlinks'>Go to my fourth component</Link>
      <Link to="/addtocart" className='navlinks'>Go to my addtocart component</Link>

      <Routes>
        <Route path="/"  element={<MyFirstComponent/>}/>
        <Route path="/second" element ={<MySecondComponent/>}/>
        <Route path="/third" element ={<MyThirdComponent/>}/>
        <Route path="/fourth" element ={<MyFourthComponent/>}/>
        <Route path="/addtocart" element ={<AddToCart/>}/>
      </Routes>
      
    </div>
    </BrowserRouter>
  );
}

export default App;
