
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import Footer from "./components/Footer";
import Home from './pages/Home'
import Productlisting from './pages/Productlisting'
import Productdetails from './pages/Productdetails';


function App() {
 

  return (
    <>
    <BrowserRouter>
    <Header/>
    <Routes>
      <Route path={"/"} element={<Home/>}/>
      <Route path={'/Productlisting'}element={<Productlisting/>}/>
      <Route path={'/Product/:id'}element={<Productdetails/>}/>
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
