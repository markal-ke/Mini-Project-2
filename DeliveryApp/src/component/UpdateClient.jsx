import React, { useState } from "react";
import { Box, Typography, Button, TextField } from "@mui/material";

export default function UpdateCustomer() {
  const [customerID, setCustomerID] = useState("");
  const [fName, setFName] = useState("");
  const [lName, setLName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");

  const handleUpdate = async (e) => {
    e.preventDefault();

    const updatedCustomer = {
      fName,
      lName,
      BuisnessName: businessName,
      PhoneNumber: phoneNumber,
      Address: address,
    };

    try {
      const response = await fetch(
        `http://localhost:8080/api/customer/${customerID}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedCustomer),
        }
      );

      if (!response.ok) {
        throw new Error("Failed to update customer");
      }

      const data = await response.json();

      console.log("Updated customer:", data);
      alert("Customer updated successfully!");

    } catch (error) {
      console.error("Error updating customer:", error);
      alert("Failed to update customer");
    }
  };

  return (
    <Box
      component="form"
      onSubmit={handleUpdate}
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "50vw",
        padding: 3,
        marginTop: 3,
        borderRadius: 2,
        backgroundColor: "#f5f5f5",
      }}
    >
      <Typography variant="h5">
        Update Customer
      </Typography>

      <TextField
        label="Customer ID"
        value={customerID}
        onChange={(e) => setCustomerID(e.target.value)}
        required
      />

      <TextField
        label="First Name"
        value={fName}
        onChange={(e) => setFName(e.target.value)}
        required
      />

      <TextField
        label="Last Name"
        value={lName}
        onChange={(e) => setLName(e.target.value)}
        required
      />

      <TextField
        label="Business Name"
        value={businessName}
        onChange={(e) => setBusinessName(e.target.value)}
      />

      
      <TextField
        label="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        required
      />

      <TextField
        label="Phone Number"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
        required
      />


      <Button
        type="submit"
        variant="contained"
        sx={{
          backgroundColor: "#2355c4",
          color: "white",
        }}
      >
        Update Customer
      </Button>
    </Box>
  );
}