import Grid from '@mui/material/Grid';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Icon from '@mdi/react';
import { mdiQrcode, mdiQrcodeScan } from '@mdi/js';
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <Typography sx={{margin:5 }} variant="h1">
        React QR Code
      </Typography>

      <Grid container spacing={6} justifyContent="center">
        <Grid item xs={6}>
          <Link to="/qr_generator">
            <Button variant="contained" size="large" color="primary">
              <Icon 
                style={{ padding: 10 }}
                path={mdiQrcode}
                title="Générer un QR"
                size={10}
                color="white"
              />
            </Button>
          </Link>
        </Grid>
        <Grid item xs={6} justifyContent={"center"}>
          <Link to="/qr_scanner">
            <Button variant="contained" size="large" color="primary">
              <Icon 
                style={{ padding: 10 }}
                path={mdiQrcodeScan}
                title="Scanner un QR"
                size={10}
                color="white"
              />
            </Button>
          </Link>
        </Grid>
      </Grid>
    </div>
  );
}

export default Home;
