import {useState, useEffect} from 'react';

//css
import './People.css';

//util
import getData from '../../utils/getData.js';

const PeopleTest = () => {
    //state
    const [loaded, setLoaded] = useState(false);
    const [pepObj, setPepObj] = useState();

    //load data
    useEffect(()=>{
        getData('people')
            .then((json) => {
                console.log('pepole:' , json);
                setPepObj(json);
                setLoaded(true);
            });
    }, []);

    if (!loaded) return (
        <h1>Loading People...</h1>
    );

    return (
        <>
            <h1>{pepObj.title}</h1>
            <h3>{pepObj.subTitle}</h3>
            <h1>Faculty</h1>
            <div className="peopleList">
                {/* need to loop through all of the people data */}
                {pepObj.faculty.map((p) => 
                    <div className="peopleListItem">
                        <img src={p.imagePath} alt="person"></img>
                        <h3>{p.name}</h3>
                    </div>
                )}
            </div>
            <h1>Staff</h1>
            <div className="peopleList">
                {/* need to loop through all of the people data */}
                {pepObj.staff.map((p) => 
                    <div className="peopleListItem">
                        <img src={p.imagePath} alt="person"></img>
                        <h3>{p.name}</h3>
                    </div>
                )}
            </div>
        </>
    );
}

export default PeopleTest;