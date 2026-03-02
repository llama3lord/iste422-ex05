import {useState, useEffect} from 'react';

import getData from '../../utils/getData.js';

//components
import EmploymentTable from './EmploymentTable.jsx';
import CoopTable from './CoopTable.jsx';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Paper from '@mui/material/Paper';

function Employment() {
    //state
    const [loaded, setLoaded] = useState(false);
    const [empObj, setEmpObj] = useState();

    //load data
    useEffect(()=>{
        getData('employment')
            .then((json) => {
                console.log('employment:' , json);
                setEmpObj(json);
                setLoaded(true);
            });
    }, []);

    if (!loaded) return (
        <h1>Loading Employment...</h1>
    );

    return (
        <>
            <Paper className="employmentInfo">
                <h1 className="sectionTitle">{empObj.introduction.title}</h1>
                <h2>{empObj.degreeStatistics.title}</h2>
                <div className="stats">
                    {empObj.degreeStatistics.statistics.map((s) => 
                        <Card variant="elevation" className="card">
                            <h4 className="statValue">{s.value}</h4>
                            <p className="statDesc">{s.description}</p>
                        </Card>
                    )}
                </div>
                <h2>{empObj.careers.title}</h2>
                <div className="careersDiv">
                    {empObj.careers.careerNames.map((c) => 
                        <Card variant="elevation" className="careerCard">
                            <h4 className="career">{c}</h4>
                        </Card>
                    )}
                </div>
            </Paper>
            <Paper className="tableDiv">
                <h1 className="sectionTitle">{empObj.introduction.content[0].title}</h1>
                <p>{empObj.introduction.content[0].description}</p>
                <EmploymentTable {...empObj.employmentTable}/> 
            </Paper>
            <Paper className="tableDiv">
                <h1 className="sectionTitle">{empObj.introduction.content[1].title}</h1>
                <p>{empObj.introduction.content[1].description}</p>
                <CoopTable {...empObj.coopTable}/>
            </Paper>
        </>
    );
}

export default Employment;