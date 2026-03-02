//import all of the libs
import {useState, useEffect} from 'react';

//import components
import About from './components/About.jsx';
import BootAcc from './components/test/BootAcc.jsx';
import PeopleTabs from './components/people/PeopleTabs.jsx';
import Minors from './components/minors/Minors.jsx';
import DegreesTabs from './components/degrees/DegreesTabs.jsx';
import Employment from './components/employment/Employment.jsx';
import { Anchor } from "antd";

//import utils
import getData from './utils/getData.js';

//import css
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  //state vars
  //const [getter, setter] = useState(init);
  //flag to know if i have data yet
  const [loaded, setLoaded] = useState(false);
  //data holder
  const [aboutObj, setAboutObj] = useState();

  //methods
  useEffect(() => {
    getData('about/')
      .then((json) => {
        setAboutObj(json);
        setLoaded(true);
      })
  }, []);

  if(!loaded) return (
    <>
      <div className='stick'>
        <h1>Welcome to the iSchool Website</h1>
        <div>...Menu Component...</div>

      </div>
      <div className="App">
        {/* all components for the project will go here */}
        <h1>Loading...</h1>
      </div>
      <h1>Vite + React</h1>
    </>
  )

  return (
    <>
      <div className='stick'>
        <h1>Welcome to the iSchool Website</h1>
        {/* <div>...Menu Component...</div> */}
        <div className="anchors">
          <Anchor direction="horizontal" targetOffset={100} items={[
            {key: "about", href:"#about", title:"About"},
            {key: "degrees", href: "#degrees", title:"Degrees"},
            {key: "minors", href: "#minors", title:"Minors"},
            {key: "employment", href: "#employment", title:"Employment"},
            {key: "people", href: "#people", title:"Staff"},
          ]}/>
        </div>
      </div>

      <div className="App" id="container">
        <div id="about">
          <About da={aboutObj}/>
        </div>
        <hr/>

        <div id="degrees">
          <DegreesTabs/>
        </div>
        <hr/>

        <div id="minors">
          <Minors/>
        </div>
        <hr/>

        <div id="employment">
          <Employment/>
        </div>
        <hr/>

        <div id="people">
          <PeopleTabs/>
        </div>
      </div>
    </>
  )
}

export default App
