import React, { useState } from 'react';
import Fab from '@mui/material/Fab';
import TextField from '@mui/material/TextField';
import Grid from '@mui/material/Grid';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import GetAppIcon from '@mui/icons-material/GetApp';
import { Link } from "react-router-dom";
import QRCode from "react-qr-code";

function QRgenerator() {
  const [qr, setQr] = useState('Mettez votre texte ou votre lien ici');

  const handleChange = (event) => {
    setQr(event.target.value);
  };

  const downloadQR = () => {
    const svg = document.getElementById("myqr");
    if (!svg) return;

    // Sérialiser le SVG en chaîne
    const serializer = new XMLSerializer();
    const svgData = serializer.serializeToString(svg);

    // Créer un canvas
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    const img = new Image();

    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      // Convertir en PNG
      const pngUrl = canvas
        .toDataURL("image/png")
        .replace("image/png", "image/octet-stream");

      // Créer un lien de téléchargement
      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = "myqr.png";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    };

    img.src = "data:image/svg+xml;base64," + btoa(svgData);
  };

  return (
    <div>
      <Link to="/">
        <Fab style={{ marginRight: 20 }} color="primary">
          <ArrowBackIcon />
        </Fab>
      </Link>
      <span>Générateur QRCode</span>

      <div style={{ marginTop: 30, marginBottom: 20 }}>
        <TextField
          onChange={handleChange}
          style={{ width: 320 }}
          value={qr}
          label="Contenu QR"
          variant="outlined"
          color="primary"
        />
      </div>

      <div>
        {qr ? (
          <QRCode
            id="myqr"
            value={qr}
            size={270}
            includeMargin={true}
          />
        ) : (
          <p>Pas d'aperçu du code QR</p>
        )}
      </div>

      <div>
        {qr ? (
          <Grid container style={{ marginTop: 20 }}>
            <Grid item xs={10}>
              <TextareaAutosize
                style={{ fontSize: 15, width: 250, height: 100 }}
                maxRows={5}
                value={qr}
                readOnly
              />
            </Grid>
            <Grid item xs={2}>
              <Fab onClick={downloadQR} sx={{ ml: 3 }} color="primary">
                <GetAppIcon />
              </Fab>
            </Grid>
          </Grid>
        ) : (
          ''
        )}
      </div>
    </div>
  );
}

export default QRgenerator;
