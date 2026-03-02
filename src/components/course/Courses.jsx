
import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 700,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

function Courses(prop) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);


    return (
        <>
            <Button onClick={handleOpen}>{prop.courseID} - {prop.title}</Button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Typography variant="h3" component="h2">
                        {prop.title}
                    </Typography>
                    <Typography variant="h6" component="h6" className="italic">
                        {prop.courseID}
                    </Typography>
                    <Typography variant="p" component="p">
                        {prop.description}
                    </Typography>
                </Box>
            </Modal>
        </>
    );
}

export default Courses;