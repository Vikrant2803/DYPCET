import React, { useState } from "react";
import { Dialog, DialogTitle, DialogContent, DialogActions, Button } from "@mui/material";

function CustomDialog() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="outlined" onClick={() => setOpen(true)} sx={{ m: 2 }}>
        Admission Info
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Admissions 2025</DialogTitle>
        <DialogContent>
          Admissions are open for the 2025 batch at D.Y. Patil College.
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

export default CustomDialog;
