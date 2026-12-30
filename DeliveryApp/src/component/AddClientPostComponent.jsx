import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
function AddCustomerForm({ businessName, setBusinessName, address, setAddress, PhoneNumber, setPhoneNumber, fName, setfName, lName, setlName, RegularCustomer, setRegularCustomer, handleSubmit }) {
  return (

    
    <form onSubmit={handleSubmit}>

       <Box
        sx={{
          borderRadius: 2,
          width: "50vw",
          height: "100vh",
          marginTop: 6,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-evenly",
          alignItems: "center",
          border: "2px solid black",
        }}
      >
 
<div>
<Typography sx={{ color: 'black', fontWeight: 'bold' }} > Buisness Name</Typography>
      <TextField
        type="text"
        placeholder="Business Name"
        label="Business Name"
        value={businessName}
        onChange={(e) => setBusinessName(e.target.value)}
        required
      />
      </div>
  
  <div>
<Typography sx={{ color: 'black', fontWeight: 'bold' }}> First Name</Typography>
       <TextField
        type="text"
        label="First Name"
        value={fName}
        onChange={(e) => setfName(e.target.value)}
        required
      />
      </div>
 
 <div>
<Typography sx={{ color: 'black', fontWeight: 'bold' }}> Last Name</Typography>
      <TextField
        type="text"
        label="Last Name"
        value={lName}
        onChange={(e) => setlName(e.target.value)}
      />
      </div>
 
 <div>
<Typography sx={{ color: 'black', fontWeight: 'bold' }}> Phone Number</Typography>
      <TextField
        type="text"
        label="Phone Number"
        value={PhoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
      />
      </div>
 
 <div>
<Typography sx={{ color: 'black', fontWeight: 'bold' }}> Address</Typography>
      <TextField
        type="text"
        label="Address"
        value={address}
        onChange={(e) => setAddress(e.target.value)}
      />
      </div>
 
 <div>
<Typography sx={{ color: 'black', fontWeight: 'bold' }}> Regular Customer</Typography>
         <TextField
        type="text"
        label="Regular Customer"
        value={RegularCustomer}
        onChange={(e) => setRegularCustomer(e.target.value)}
      />
</div>
    </Box>
    </form>
  );
}

export default AddCustomerForm;