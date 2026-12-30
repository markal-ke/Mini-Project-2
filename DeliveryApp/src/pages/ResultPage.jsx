import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import Icon from '@mui/material/Icon';
import TextField from '@mui/material/TextField';

export default function ResultPage() {
  return (
  <Box sx={{ flexGrow: 1,  alignItems: 'center', display: 'flex', flexDirection: 'column'}}>
          <Box sx={{ backgroundColor: "#2355c4", borderRadius: 2, width: '51vw', height: '10vh',  display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center'}} >  
              <Typography sx={{ fontSize: '48px', color: 'white', fontWeight: 'bold' }}>
              List Creation
            </Typography>
              </Box>
  

        <Typography sx={{ fontSize: '48px', color: 'black', fontWeight: 'bold', marginTop: '2vh'}}>
          Results
        </Typography>

        <Box sx={{ borderRadius: 2, width: '50vw', height: '100vh', marginTop: 6, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', border: '2px solid black'}}> 

        </Box>

       <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', width: '60vw', marginTop: '2vh', marginBottom: '5vh'}}>
             <Button sx={{ backgroundColor: "#2355c4",color: 'white', width: '14vw', height: '8vh', fontSize: '36px'}}>Return</Button>
          <Button sx={{ backgroundColor: "#2355c4",color: 'white', width: '14vw', height: '8vh', fontSize: '36px'}}> Upload</Button>
        </div>
             
        
    </Box>
    
  );
  
}
