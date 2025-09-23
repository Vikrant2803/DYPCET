import React, { useState } from "react";
import { Snackbar, Button } from "@mui/material";

function CustomSnackbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="contained" color="success" onClick={() => setOpen(true)} sx={{ m: 2 }}>
        Show Notification
      </Button>
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={() => setOpen(false)}
        message="Admission form submitted!"
      />
    </>
  );
}

export default CustomSnackbar;
