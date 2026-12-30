import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import { useState } from "react";
import AddCustomerForm from "../component/AddClientPostComponent";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import Icon from "@mui/material/Icon";
import TextField from "@mui/material/TextField";
import { useNavigate, Outlet } from "react-router-dom";

function AddClientPage() {
  const [businessName, setBusinessName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [fName, setfName] = useState("");
  const [lName, setlName] = useState("");
  const [RegularCustomer, setRegularCustomer] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:8080/api/customer/create",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            BusinessName: businessName,
            PhoneNumber: phoneNumber,
            fName: fName,
            lName: lName,
            Address: address,
            RegularCustomer: RegularCustomer,
          }),
        },
      );

      if (!response.ok) {
        throw new Error("Failed to create customer");
      }

      const data = await response.json();

      console.log("Customer created:", data);

      setBusinessName("");
      setAddress("");
      setPhoneNumber("");
      setfName("");
      setlName("");
      setRegularCustomer("");
    } catch (error) {
      console.error(error);
    }
  };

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
          Add Client
        </Typography>
      </Box>

      <div>
        <AddCustomerForm
          businessName={businessName}
          setBusinessName={setBusinessName}
          address={address}
          setAddress={setAddress}
          PhoneNumber={phoneNumber}
          setPhoneNumber={setPhoneNumber}
          fName={fName}
          setfName={setfName}
          lName={lName}
          setlName={setlName}
          RegularCustomer={RegularCustomer}
          setRegularCustomer={setRegularCustomer}
          handleSubmit={handleSubmit}
        />
      </div>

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
            width: "14vw",
            height: "8vh",
            whiteSpace: "nowrap",
            backgroundColor: "#2355c4",
            color: "white",
            px: 2,
            height: "8vh",
            fontSize: "clamp(12px, 3vw, 30px)",
          }}
          onClick={() => navigate("/")}
        >
          Return
        </Button>
        <form id="customerForm" onSubmit={handleSubmit}></form>
        <Button
          type="submit"
          form="customerForm"
          variant="contained"
          sx={{
            width: "14vw",
            height: "8vh",
            whiteSpace: "nowrap",
            backgroundColor: "#2355c4",
            color: "white",
            px: 2,
            height: "8vh",
            fontSize: "clamp(12px, 3vw, 30px)",
          }}
        >
          {" "}
          Add
        </Button>
      </div>
    </Box>
  );
}

export default AddClientPage;
