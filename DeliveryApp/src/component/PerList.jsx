import { useState, useEffect } from "react";
import { SearchResults } from "./SearchResults";
import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

export const PerList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [customers, setCustomers] = useState([]);

  // Fetch customers when the component loads
  useEffect(() => {
    fetch("http://localhost:8080/api/customer")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch customers");
        }
        return response.json();
      })
      .then((data) => {
        console.log("API Response:", data);

        const customerData = Array.isArray(data)
          ? data
          : Array.isArray(data.data)
            ? data.data
            : Array.isArray(data.customers)
              ? data.customers
              : [];

        setCustomers(customerData);
      })
      .catch((error) => {
        console.error("Error fetching customers:", error);
      });
  }, []);

  // Filter customers based on the search term
  const filteredResults = customers.filter((customer) => {
    const search = searchTerm.trim().toLowerCase();

    return (
      String(customer.BusinessName ?? "")
        .toLowerCase()
        .includes(search) ||
      String(customer.fName ?? "")
        .toLowerCase()
        .includes(search) ||
      String(customer.lName ?? "")
        .toLowerCase()
        .includes(search)
    );
  });

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  return (
    <>
      <Box
        sx={{
          "& > :not(style)": {
            m: 1,
            width: "25ch",
            borderRadius: 2,
          },
        }}
        bgcolor="black"
      >
        <TextField
          placeholder="Search for a customer..."
          value={searchTerm}
          onChange={handleSearchChange}
          variant="filled"
          sx={{
            backgroundColor: "#cecece",
            borderRadius: 1,
          }}
        />
      </Box>

      <SearchResults
        results={filteredResults}
        searchTerm={searchTerm}
      />
    </>
  );
};