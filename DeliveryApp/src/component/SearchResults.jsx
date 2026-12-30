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
import TextField from "@mui/material/TextField";
import { useNavigate } from "react-router-dom";
import Typography from "@mui/material/Typography";

export const SearchResults = ({ results = [], searchTerm = "" }) => {
  const [currentMount, setCurrentMount] = useState([]);
  const [values, setValues] = useState({});

  const handleSubmit = (result) => {
    setCurrentMount((prev) => {
      const alreadyExists = prev.some(
        (customer) => customer._id === result._id,
      );

      if (alreadyExists) {
        return prev;
      }

      return [
        ...prev,
        {
          ...result,
          checked: false,
        },
      ];
    });
  };

  const handleRemove = (id) => {
    setCurrentMount((prev) => prev.filter((result) => result._id !== id));

    setValues((prev) => {
      const updatedValues = { ...prev };
      delete updatedValues[id];
      return updatedValues;
    });
  };

  const handleResetList = () => {
    setCurrentMount([]);
    setValues({});
  };

  const handleNumberChange = (id, value) => {
    setValues((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  const total = Object.values(values).reduce(
    (sum, value) => sum + (Number(value) || 0),
    0,
  );

  const navigate = useNavigate();

  const handleViewResults = () => {
    navigate("/results", {
      state: {
        mounts: currentMount,
        values: values,
        total: total,
      },
    });
  };

  return (
    <>
      {searchTerm.trim() !== "" && (
        <div className="results-container">
          <div className="results-list">
            {results.map((result) => (
              <div key={result._id} className="result-item">
                <Typography variant="h5" sx={{ color: "black", fontWeight: "bold" }}> 
                {result.BusinessName}
                <br />
                </Typography>
                <Typography variant="h6" sx={{ color: "black" }}> 
                {result.fName} {result.lName}
                </Typography>
                

                <Button
                  className="Button-Space"
                  variant="contained"
                  sx={{
                    backgroundColor: "#565656",
                    color: "#ffffff",
                    "&:hover": {
                      backgroundColor: "#b4b4b4",
                      borderRadius: 4,
                    },
                  }}
                  type="button"
                  onClick={() => handleSubmit(result)}
                >
                  Add
                </Button>
                <br />
              </div>
            ))}
          </div>
        </div>
      )}

      <br />

      <Box
        sx={{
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
        <h3>Checklist</h3>
<Box
    sx={{
      width: "50%",
      flex: 1,
      minHeight: 0,
      overflowY: "auto",
    }}
  >
        {currentMount.map((result) => (
           <Card> 
          <div key={result._id}>
           <CardContent> 
            <Typography variant="h6" sx={{ color: "black", fontWeight: "bold" }}> 
            {result.BusinessName}
            </Typography>
      
            {result.fName} {result.lName}
            <br />
            <br />
            <TextField
              type="number"
              label="Enter Number"
              value={values[result._id] ?? ""}
              onChange={(e) => handleNumberChange(result._id, e.target.value)}
            />
            <br/>
            <br/>
            <Button
              variant="contained"
              color="error"
              onClick={() => handleRemove(result._id)}
            >
              Remove
            </Button>
            </CardContent>
          </div>
          </Card>
          
        ))}
 </Box>
        <h3>Total: {total}</h3>

        <button onClick={handleResetList}>Reset</button>
      </Box>
    </>
  );
};
