import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { NewResult } from "./NewResult";

// This component is responsible for "DEALING WITH THE SEARCHING OF THE NAME OF THE MOUNTS"

export const NewSearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);

useEffect(() => {
  fetch("http://localhost:8080/api/customer")
    .then((response) => response.json())
    .then((data) => {
      console.log("API Response:", data);

      const customers = Array.isArray(data)
        ? data
        : Array.isArray(data.data)
          ? data.data
          : [];

      const filteredResults = customers.filter((customer) => {
        const search = searchTerm.toLowerCase().trim();

        return (
          String(customer.fName ?? "").toLowerCase().includes(search) ||
          String(customer.lName ?? "").toLowerCase().includes(search) ||
          String(customer.BuisnessName ?? "").toLowerCase().includes(search)
        );
      });

      setResults(filteredResults);
    })
    .catch((error) => {
      console.error("Error fetching customers:", error);
    });
}, [searchTerm]);

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <>
      <Box
        component="form"
        sx={{ "& > :not(style)": { m: 1, width: "75ch", borderRadius: 2} }}
        noValidate
        autoComplete="off"
        bgcolor= "black"
      >
      <TextField
        placeholder="Search for a customer..."
        value={searchTerm}
        onChange={handleSearchChange}
        variant= "filled"
         sx={{ 
          backgroundColor: "#cecece",
          borderRadius: 1
  }}
        />


      </Box>

      <Box component="form"
        sx={{ "& > :not(style)": { m: 1, width: "121ch", borderRadius: 2, borderColor: "black"} }}
        noValidate
        autoComplete="off"
        bgcolor= "black"
      >
        
        <NewResult results={results} />
      </Box>
    </>
  );
}
