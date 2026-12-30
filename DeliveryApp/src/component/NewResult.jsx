// This component is responsible for "DISPLAYING THE RESULTS FROM THE SEARCH FUNCTION"

import React, { useState } from "react";
import "./SearchResults.css";;
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";

export const NewResult = ({ results = [] }) => {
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
      prev.map((customer) =>
        customer.id === id ? { ...customer, checked: !customer.checked } : customer,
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
          
        }}
        >
      <Box
    sx={{
      width: "50%",
      flex: 1,
      minHeight: 0,
      overflowY: "auto",
    }}
  >
        {results.map((result) => (
  <Card
    key={result._id}
    sx={{
      width: "80%",
      marginBottom: 2,
      borderRadius: 2,
      boxShadow: 3,
    }}
  >
    <CardContent>

       <Typography variant="body2">
        CustomerID: {result._id}
      </Typography>

      <Typography variant="h6">
        {result.fName} {result.lName}
      </Typography>

      <Typography variant="body1">
        Business: {result.BusinessName ?? result.BuisnessName ?? "N/A"}
      </Typography>

      <Typography variant="body1">
        Address: {result.Address}
      </Typography>

      <Typography variant="body1">
        Phone: {result.PhoneNumber}
      </Typography>
    </CardContent>
  </Card>
))}
</Box>
</Box>

    </>
  );
};
