import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Icon from "@mui/material/Icon";
import TextField from "@mui/material/TextField";
import { NewSearch } from "../component/NewSearch";
import { NewResult } from "../component/NewResult";
import { useNavigate } from "react-router-dom";
import UpdateCustomer from "../component/UpdateClient";
export default function SearchPage() {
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
          Client Search
        </Typography>
      </Box>
      <NewSearch />
      <UpdateCustomer />
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          alignItems: "center",
          width: "60vw",
          marginTop: "2vh",
          marginBottom: "5vh",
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
          onClick={() => navigate("/")}
        >
          Return
        </Button>
      
       
      </div>
    </Box>
  );
}
