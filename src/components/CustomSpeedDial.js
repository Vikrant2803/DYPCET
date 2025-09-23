import React, { useState } from 'react';
import { SpeedDial, SpeedDialIcon, SpeedDialAction } from '@mui/material';
import { Share, Edit, Print, FileCopy } from '@mui/icons-material';

const actions = [
  { icon: <FileCopy />, name: 'Copy' },
  { icon: <Share />, name: 'Share' },
  { icon: <Print />, name: 'Print' },
  { icon: <Edit />, name: 'Edit' },
];

function CustomSpeedDial() {
  const [open, setOpen] = useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <SpeedDial
      ariaLabel="SpeedDial basic example"
      sx={{ position: 'fixed', bottom: 16, right: 16 }}
      icon={<SpeedDialIcon />}
      onClose={handleClose}
      onOpen={handleOpen}
      open={open}
    >
      {actions.map((action) => (
        <SpeedDialAction
          key={action.name}
          icon={action.icon}
          tooltipTitle={action.name}
          onClick={handleClose}
        />
      ))}
    </SpeedDial>
  );
}

export default CustomSpeedDial;
