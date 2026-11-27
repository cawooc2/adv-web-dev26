// import all dependencies, other components
import Header from './my-components/include/Header';
import Footer from './my-components/include/Footer';
import Home from './my-components/Home';
import AdvancedJS from './my-components/AdvancedJS';
import FAQ from './my-components/FAQ';
import Bookings from './my-components/Bookings';

import { BrowserRouter, Routes, Route } from 'react-router-dom';

// function component 'app'
function App() {

  // component ui: html rendering
  return (
    <> {/* react fragment: serve as parent component in jsx and doesn't add anything to the dom */}
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/advancedJS' element={<AdvancedJS />} /> 
        <Route path='/faq' element={<FAQ />} />
        <Route path='/bookings' element={<Bookings />} />
      </Routes>
      <Footer />
    </BrowserRouter>
    </>
  );
}
export default App;