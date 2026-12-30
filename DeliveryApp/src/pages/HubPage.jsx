import { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import { useNavigate, Outlet } from "react-router-dom";

export default function HubPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        flexGrow: 1,
        alignItems: "center",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          backgroundColor: "#2355c4",
          borderRadius: 2,
          width: "51vw",
          height: "10vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Typography
          sx={{ fontSize: "48px", color: "white", fontWeight: "bold" }}
        >
          Hub Page
        </Typography>
      </Box>

      <Box
        sx={{
          borderRadius: 2,
          width: "50vw",
          height: "50vh",
          marginTop: 6,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#2355c4",
            color: "white",
            width: "clamp(150px, 25vw, 350px)",
            minHeight: "clamp(50px, 10vh, 120px)",
            fontSize: "clamp(14px, 3vw, 30px)",
            whiteSpace: "nowrap",
            textAlign: "center",
            px: 2,
          }}
          onClick={() => navigate("/listmaker")}
        >
          List Creation
        </Button>
        <br />
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#2355c4",
            color: "white",
            width: "clamp(150px, 25vw, 350px)",
            minHeight: "clamp(50px, 10vh, 120px)",
            fontSize: "clamp(14px, 3vw, 30px)",
            whiteSpace: "nowrap",
            textAlign: "center",
            px: 2,
          }}
          onClick={() => navigate("/searchpage")}
        >
          {" "}
          Client Search
        </Button>
        <br />
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#2355c4",
            color: "white",
            width: "clamp(150px, 25vw, 350px)",
            minHeight: "clamp(50px, 10vh, 120px)",
            fontSize: "clamp(14px, 3vw, 30px)",
            whiteSpace: "nowrap",
            textAlign: "center",
            px: 2,
          }}
          onClick={() => navigate("/past")}
        >
          Past Deliveries
        </Button>
        <br />
        <Button
          variant="contained"
          sx={{
            backgroundColor: "#2355c4",
            color: "white",
            width: "clamp(150px, 25vw, 350px)",
            minHeight: "clamp(50px, 10vh, 120px)",
            fontSize: "clamp(14px, 3vw, 30px)",
            whiteSpace: "nowrap",
            textAlign: "center",
            px: 2,
          }}
          onClick={() => navigate("/add")}
        >
          {" "}
          Add Client
        </Button>
      </Box>
    </Box>
  );
}
