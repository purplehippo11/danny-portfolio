import './App.css'
import naughtyWilliam from './assets/naughty_williamn.jpg'

function App() {
  const yourName = "Danny";
  const currentYear = 2026;
  const favColor =  "red";


  return (

    <div>

      <h1>Hello, React!</h1>

      <h2>My name is {yourName}</h2>

      <p>I’m learning React in {currentYear}.</p>

      <p>This is my first React component!</p>

      <p>My favorite color is {favColor}.</p>

      <h3>Three things I'm excited to build with react:</h3>
      <ul>
        <li>A more responsive and cooler version of my story game</li>
        <li>An interactive dashboard</li>
        <li>A recipe app that imports my cookbook onto a website</li>
      </ul>

      <img
        className="profile-image"
        src={naughtyWilliam}
        alt="William Thurber"
      />

    </div>

  );

}


export default App;