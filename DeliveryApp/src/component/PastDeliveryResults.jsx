// This component is responsible for "DISPLAYING THE RESULTS FROM THE SEARCH FUNCTION"

import React, { useState } from "react";
import "./SearchResults.css";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Checkbox from "@mui/material/Checkbox";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

export const PastDeliveryResults = ({ results = [] }) => {
  const [currentMount, setCurrentMount] = useState([]);

  const handleSubmit = (result) => {
    setCurrentMount((prev) => [
      ...prev,
      {
        ...result,
        checked: false,
      },
    ]);
  };

  const toggleCheck = (id) => {
    setCurrentMount((prev) =>
      prev.map((mount) =>
        mount.id === id ? { ...mount, checked: !mount.checked } : mount,
      ),
    );
  };

  const handleResetList = () => {
    e.preventDefault();
    setCurrentMount([]);
  };

  return (
    <>
      <Box sx={{
          borderRadius: 2,
          width: "50vw",
          height: "100vh",
          marginTop: 6,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          border: "2px solid black",
          overflowY: 'auto',
        }}
        >
           {results.map((result) => (
        <Card
    key={result._id}
    sx={{
      width: "90%",
      marginBottom: 2,
      borderRadius: 2,
      boxShadow: 3,
    }}
  >
    
        <CardContent>
         
            
             <Typography variant="h6">
                {result.customer}
                </Typography>
               <Typography variant="body1"> 
                Date: {new Date(result.Date).toLocaleDateString("en-AU")}
                </Typography>
                <br />
                <Typography variant="body1"> 
                Parcel Amount: {result.ParcelAmount}
              </Typography>
          
          
          </CardContent>
       </Card>
       ))}
      </Box>
    </>
  );
};
