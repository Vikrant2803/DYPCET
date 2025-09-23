import React from "react";
import { Table, TableBody, TableCell, TableHead, TableRow, Paper, TableContainer } from "@mui/material";

function CustomTable() {
  const data = [
    { name: "Computer Science", seats: 120 },
    { name: "Mechanical", seats: 90 },
    { name: "Civil", seats: 80 },
  ];

  return (
    <TableContainer component={Paper} sx={{ my: 4 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Course</TableCell>
            <TableCell>Seats</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row, index) => (
            <TableRow key={index}>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.seats}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default CustomTable;
