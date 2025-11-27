import Footer from './common/Footer'
import About from './pages/About';
import Contact from './pages/Contact';
import Exerciseslist from './pages/Exerciseslist';
import Gallery from './pages/Gallery';
import Home from './pages/Home'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.css";
import Exercisedetails from './pages/Exercisedetails';
import Bodypartlist from './pages/Bodypartlist';
import Equipmentlist from './pages/Equipmentlist';
import Targetlist from './pages/Targetlist';
import Exercisesbybodypart from './pages/Exercisesbybodypart';
import Exrcisesbyequipment from './pages/Exrcisesbyequipment';
import Exercisesbytarget from './pages/Exercisesbytarget';
import Search from './pages/Search';
import HeaderComponent from './common/HeaderComponent';

function App() {
  
  return (
    <>
      <BrowserRouter>
        <HeaderComponent/>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/about' element={<About/>}></Route>
          <Route path='/exerciseslist' element={<Exerciseslist/>}></Route>
          <Route path='/exercise/:id' element={<Exercisedetails />}></Route>
          <Route path='/search' element={<Search />}></Route>
          <Route path='/bodypartlist' element={<Bodypartlist />}></Route>
          <Route path='/exercisesbybodypart/:bodypart' element={<Exercisesbybodypart />}></Route>
          <Route path='/equipmentlist' element={<Equipmentlist />}></Route>
          <Route path='/exrcisesbyequipment/:equipment' element={<Exrcisesbyequipment />}></Route>
          <Route path='/targetlist' element={<Targetlist />}></Route>
          <Route path='/exercisesbytarget/:target' element={<Exercisesbytarget />}></Route>
          <Route path='/gallery' element={<Gallery/>}></Route>
          <Route path='/contact' element={<Contact/>}></Route>
        </Routes>
        <Footer />
      </BrowserRouter>
    </>
  )
}

export default App
