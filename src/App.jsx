import './App.css';
import go from './assets/images.jpg';

function App() {
  const yourName = "Samuel";
  const currentYear = 2026;
  const favoriteColor = "Blue"; 
  return (
    <div>
      <Footer />
     
     
      <h1>Hello, React!</h1>
      
      <h2>My name is {yourName}</h2>
     
      <p>My favorite color is {favoriteColor}</p>
    </div>);
}

function Footer() {
  return <img src={go} alt="Company logo" />;
}

export default App;
