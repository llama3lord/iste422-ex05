import {useState, useEffect} from 'react';

//css
import './People.css';

//util
import getData from '../../utils/getData.js';

//components
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import PeopleGroup from './PeopleGroup.jsx';
import Paper from '@mui/material/Paper';

function FillExample() {
    //state
    const [loaded, setLoaded] = useState(false);
    const [pepObj, setPepObj] = useState();

    //load data
    useEffect(()=>{
        getData('people')
            .then((json) => {
                console.log('people:' , json);
                setPepObj(json);
                setLoaded(true);
            });
    }, []);

    if (!loaded) return (
        <h1>Loading People...</h1>
    );


  return (
    <>
        <Paper className="peoplePaper">
            <h1 className="sectionTitle">{pepObj.title}</h1>
            <h3 className="centerText">{pepObj.subTitle}</h3>
            <Tabs
            defaultActiveKey="faculty"
            id="fill-tab-example"
            className="mb-3"
            fill
            >
                <Tab eventKey="faculty" title="Faculty">
                    <PeopleGroup title="Faculty" pepGroup={pepObj.faculty}/>
                </Tab>
                <Tab eventKey="staff" title="Staff">
                    <PeopleGroup title="Staff" pepGroup={pepObj.staff}/>
                </Tab>
            </Tabs>
        </Paper>
    </>
  );
}

export default FillExample;