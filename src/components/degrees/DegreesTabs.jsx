import {useState, useEffect} from 'react';

//util
import getData from '../../utils/getData.js';

//components
import Accordion from 'react-bootstrap/Accordion';

//css
import './Degrees.css';

function DegreesTabs() {
    //state
    const [loaded, setLoaded] = useState(false);
    const [degObj, setDegObj] = useState();

    //load data
    useEffect(()=>{
        getData('degrees')
            .then((json) => {
                console.log('degrees:' , json);
                setDegObj(json);
                setLoaded(true);
            });
    }, []);

    let key = 0;

    if (!loaded) return (
        <h1>Loading Degrees...</h1>
    );

    return (
        <>
            <div className="degreeDiv">
                <h1 className="sectionTitle">Undergrad Degrees</h1>

                <Accordion>
                    {degObj.undergraduate.map((d) => 
                        <div className="degreeItem" key={d.degreeName}>
                            <Accordion.Item eventKey={key++}>
                                <Accordion.Header>{d.title}</Accordion.Header>
                                <Accordion.Body>
                                    <p>{d.description}</p>
                                    {d.concentrations.map((c) => 
                                        <p>{c}</p>
                                    )}
                                </Accordion.Body>
                            </Accordion.Item>
                        </div>
                    )}
                </Accordion>

                <h1 className="sectionTitle">Graduate Degrees</h1>
                <Accordion>
                    {degObj.graduate.map((d) => 
                        <div className="degreeItem" key={d.degreeName}>
                            <Accordion.Item eventKey={key++}>
                                {!d.title && <Accordion.Header>{d.degreeName}</Accordion.Header>}
                                {d.title && <Accordion.Header>{d.title}</Accordion.Header>}
                                <Accordion.Body>
                                    <p>{d.description}</p>
                                    {d.concentrations && <h4>Concentrations:</h4>}
                                    {d.concentrations && d.concentrations.map((c) => 
                                        <p>{c}</p>
                                    )}
                                    {d.availableCertificates && <h4>Available Certificates:</h4>}
                                    {d.availableCertificates && d.availableCertificates.map((c) =>
                                        <p>{c}</p>
                                    )}
                                </Accordion.Body>
                            </Accordion.Item>
                        </div>
                    )}
                </Accordion>
            </div>
        </>
    );
}

export default DegreesTabs;
