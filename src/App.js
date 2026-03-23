import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.min.js';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import GetProducts from './components/GetProducts';
import AddProducts from './components/AddProducts';
import Mpesa from './components/Mpesa';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';









function App() {
  return (

    

    <Router>
    <div className="App">
      
      

      
      <header className='App-header' >
        <h1 className='text-info font-bold text-2xl'>UNWRAP YOUR SMILE WITH GIFTGLOW </h1>
      
      </header>

      <nav  id='nav'className='m-6 btn bg-muted'>

        <Link className='btn bg-warning m-3 text-neon link' to='/'>GetProducts</Link>
        <Link className='btn bg-warning m-3 text- link' to='/addproducts'>AddProducts</Link>
        <Link className='btn bg-warning m-3 text-red link' to='/signup'>SignUp</Link>
        <Link className='btn bg-warning m-3 text-red link' to='/signin'>SignIn</Link>
        
        


      </nav>






      <Routes>





      <Route path='/' element={ <GetProducts/>}/>
      <Route path='/addproducts' element={ <AddProducts/>}/>
      <Route path='/signup' element={ <SignUp/>}/>
      <Route path='/signin' element={ <SignIn/>}/>
      <Route path='/mpesa' element={ <Mpesa/>}/>





      </Routes>

      
         


    
      

      

        
      
      
    </div>
    </Router>
  );
}

export default App;
    



