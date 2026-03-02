//components
import { DataGrid } from '@mui/x-data-grid';

//css
import './Employment.css';

function CoopTable(prop) {
    const columns = [
        {
            field: 'employer',
            headerName: 'Employer',
            width: 300
        },
        {
            field: 'degree',
            headerName: 'Degree',
            width: 150
        },
        {
            field: 'city',
            headerName: 'City',
            width: 200
        },
        {
            field: 'term',
            headerName: 'Term',
            width: 100
        }
    ];

    let key = 0;
    function getUniqueKey() {
        key++;
        return key;
    }

    return (
        <>
            <h4>{prop.title}</h4>
            <div className="table">
                <DataGrid
                    columns={columns}
                    rows={prop.coopInformation}
                    getRowId={getUniqueKey}
                />
            </div>
        </>
    );
}

export default CoopTable;