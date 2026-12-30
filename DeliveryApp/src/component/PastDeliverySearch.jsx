import { useState, useEffect } from "react";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
import { PastDeliveryResults } from "./PastDeliveryResults";

// This component is responsible for "DEALING WITH THE SEARCHING OF THE NAME OF THE MOUNTS"

export const PastDeliverySearch = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [results, setResults] = useState([]);

  useEffect(() => {
   fetch("http://localhost:8080/api/parcel")
    .then((response) => response.json())
    .then((data) => {
      console.log("API Response:", data);

      const customers = Array.isArray(data)
        ? data
        : Array.isArray(data.customers)
          ? data.customers
          : [];

      const filteredResults = data.data.filter((customer) =>
  String(customer._id ?? "")
    .toLowerCase()
    .includes(searchTerm.toLowerCase())
);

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
        placeholder="Search for a mount..."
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
        <PastDeliveryResults results={results} />
      </Box>
    </>
  );
}
