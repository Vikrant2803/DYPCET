import React from "react";
import { List, ListItem, ListItemText, Paper } from "@mui/material";

function CustomList() {
  const facilities = ["Library", "Hostel", "Sports Complex", "Cafeteria"];

  return (
    <Paper sx={{ p: 2, my: 4 }}>
      <List>
        {facilities.map((item, index) => (
          <ListItem key={index}>
            <ListItemText primary={item} />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
}

export default CustomList;
