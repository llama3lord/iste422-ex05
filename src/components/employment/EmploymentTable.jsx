//components
import { DataGrid } from '@mui/x-data-grid';

//css
import './Employment.css';

function EmploymentTable(prop) {
    const columns = [
        {
            field: 'employer',
            headerName: 'Employer',
            width: 300
        },
        {
            field: 'degree',
            headerName: 'Degree',
            width: 100
        },
        {
            field: 'city',
            headerName: 'City',
            width: 200
        },
        {
            field: 'title',
            headerName: 'Title',
            width: 300
        },
        {
            field: 'startDate',
            headerName: 'Start Date',
            width: 100
        }
    ];

    let key = 0;
    function getUniqueKey() {
        let uKey = key;
        key++;
        return key;
    }

    return (
        <>
            <h4>{prop.title}</h4>
            <div className="table">
                <DataGrid
                    columns={columns}
                    rows={prop.professionalEmploymentInformation}
                    getRowId={getUniqueKey}
                />
            </div>
        </>
    );
}

export default EmploymentTable;