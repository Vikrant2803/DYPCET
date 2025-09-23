import React from "react";
import { ButtonGroup, Button } from "@mui/material";

function CustomButtonGroup() {
  return (
    <ButtonGroup variant="contained" aria-label="outlined primary button group" sx={{ m: 2 }}>
      <Button>One</Button>
      <Button>Two</Button>
      <Button>Three</Button>
    </ButtonGroup>
  );
}

export default CustomButtonGroup;
