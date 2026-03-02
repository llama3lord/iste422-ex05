import {useState, useEffect} from 'react';

import getData from '../../utils/getData.js';

import MinorDegree from './MinorDegree.jsx';
import Courses from '../course/Courses.jsx';
import { Accordion } from 'react-bootstrap';

import './Minors.css';

function Minors() {
    //state
    const [loaded, setLoaded] = useState(false);
    const [minObj, setMinObj] = useState();
    const [corObj, setCorObj] = useState();

    //load data
    useEffect(()=>{
        getData('minors/UgMinors')
            .then((json) => {
                console.log('minors:' , json);
                setMinObj(json);
                getData('course')
                    .then((json2) => {
                        setCorObj(json2);
                        setLoaded(true);
                    });
            });
    }, []);

    let key=0;

    if (!loaded) return (
        <h1>Loading Minors...</h1>
    );

    return (
        <>
            <div className="minorsDiv">
                <h1 className="sectionTitle">Minors</h1>
                <Accordion>
                    {minObj.UgMinors.map((d) => 
                        <div className="minorsListItem" key={d.name}>
                            <div className="degreeItem" key={d.name}>
                                <Accordion.Item eventKey={key++}>
                                    <Accordion.Header>{d.title}</Accordion.Header>
                                    <Accordion.Body>
                                        <p>{d.description}</p>
                                        {/*Classes*/}
                                        <h5>Courses:</h5>
                                        {d.courses.map((c) => 
                                            <div>
                                                {corObj.map((element) => 
                                                    <>
                                                        {(element.courseID === c) && <Courses {...element}/>}
                                                        {/* create a modal popup */}
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </Accordion.Body>
                                </Accordion.Item>
                            </div>
                        </div>
                    )}
                </Accordion>
            </div>
        </>
    );
}


export default Minors;