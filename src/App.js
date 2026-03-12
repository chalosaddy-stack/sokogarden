import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css'
import SignUp from './components/SignUp';
import SignIn from './components/SignIn';
import MpesaPayment from './components/MpesaPayment';
import GetProducts from './components/GetProducts';
import AddProducts from './components/AddProduct';
import { BrowserRouter, Route, Link, Routes } from 'react-router-dom';
import NavBar from './components/Navbar';
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <header className="App-header bg-warning">
          <h1 className='display-3 p-2 text-center fw-bold text-light'>SokoGarden - Buy & sell Online</h1>

        </header>
        <NavBar/>
        {/* create routes */}
        <Routes>
          {/* map your single routes */}
          <Route path='/signup' element={<SignUp/>} />
          <Route path='/signin' element={<SignIn/>} />
          <Route path='/mpesa' element={<MpesaPayment/>} />
          {/* get products is the default component */}
          <Route path='/' element={<GetProducts/>} />
          <Route path='/addproducts' element={<AddProducts/>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
