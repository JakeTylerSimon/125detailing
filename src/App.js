import './App.css';
import Logo from './images/logo.png'
import Z from './images/z.jpeg'
import Truck from './images/truck.jpeg'
import Boat from './images/boat.jpeg'
import Porsche from './images/porsche.jpeg'
import Card from './images/card.png'

function App() {
  return (
    <div className="App">
      <div className="logo">
        <img src={Logo} alt="" />
      </div>
      <div className="textBg">
        <div className="text">
          <h1>125 Detailing</h1>
          <h2>Supreme vehicle detailing in the 951 area!</h2>
          <p>125 Detailing is a premium Auto Care based out of Corona, California . We cover all vehicles and vessels including Cars, Trucks, Boats, Jetskis, UTVs. 125 Detailing uses the highest end products only. We cover Corona, Norco, Riverside, Anaheim, Chino Hills and more! We provide Ceramic Coatings, Interior Extractions, Paint Corrections, Headlight Restorations and more!</p>
          <h3>Book Today!</h3>
          <h3 className='number'>951-751-6962</h3>
        </div>
      </div>
      <div className="images">
        <img src={Z} alt="" />
        <img src={Truck} alt="" />
        <img src={Boat} alt="" />
        <img src={Porsche} alt="" />
        <img src={Card} alt="" />
      </div>
    </div>
  );
}

export default App;
