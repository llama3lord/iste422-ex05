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
  width: 500,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function PeopleModal(prop) {
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <div>
        <img onClick={handleOpen} src={prop.imagePath} alt="Person"/>
        <br/>
      <Button onClick={handleOpen}>{prop.name}</Button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography variant="h3" component="h2">
            {prop.name}
          </Typography>
          <Typography variant="h5" component="h2">
            {prop.username}
          </Typography>
          <Typography variant="h5" component="h2">
            {prop.title}
          </Typography>
          <Typography variant="h5" component="h2">
            {prop.interestArea}
          </Typography>
          <Typography variant="h5" component="h2">
            {prop.tagline}
          </Typography>
          {prop.office && <Typography variant="h5" component="h2">
              Office: {prop.office}
            </Typography>
          }
          {prop.website &&
            <Typography variant="h5" component="h2">
              Website: <a href={prop.website} target="_blank">My Site</a>
            </Typography>
          }
          {prop.twitter && 
            <Typography variant="h5" component="h2">
              Twitter: <a href={`https://x.com/${prop.twitter}`} target="_blank">{prop.twitter}</a>
            </Typography>
          }
          {prop.facebook && 
            <Typography variant="h5" component="h2">
              Facebook: <a href={`https://facebook.com/${prop.facebook}`} target="_blank">{prop.facebook}</a>
            </Typography>
          }
          {prop.email && 
            <Typography variant="h5" component="h2">
              Email: <a href={`mailto:${prop.email}`}>{prop.email}</a>
            </Typography>
          }
          {prop.phone &&
            <Typography variant="h5" component="h2">
              Phone Number: <a href={`tel:${prop.phone}`}>{prop.phone}</a>
            </Typography>
          }
        </Box>
      </Modal>
    </div>
  );
}
