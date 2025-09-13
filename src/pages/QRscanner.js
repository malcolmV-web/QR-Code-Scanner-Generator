import React, { useState } from 'react';
import Fab from '@mui/material/Fab';
import TextareaAutosize from '@mui/material/TextareaAutosize';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Link } from "react-router-dom";
import QrReader from 'react-qr-scanner';

function QRscanner() {
  const [qrscan, setQrscan] = useState('Aucun résultat');
  const [scannerKey, setScannerKey] = useState(0); // clé pour forcer le re-render

  const handleScan = (data) => {
    if (data) {
      setQrscan(data.text || data);

      // Forcer le re-render du scanner pour permettre un nouveau scan
      setScannerKey(prev => prev + 1);
    }
  };

  const handleError = (err) => {
    console.error(err);
  };

  return (
    <div style={{ textAlign: 'center', paddingTop: 20 }}>
      <Link to="/">
        <Fab sx={{ marginRight: 3 }} color="primary">
          <ArrowBackIcon />
        </Fab>
      </Link>
      <span>Scanner QRCode</span>

      {/* Conteneur caméra avec overlay */}
      <div style={{ position: "relative", width: 320, height: 240, marginTop: 40 }}>
        <QrReader
          key={scannerKey} // clé dynamique pour re-render
          delay={100}
          onError={handleError}
          onScan={handleScan}
          style={{ width: "100%", height: "100%" }}
        />
        {/* Overlay de cadrage */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            pointerEvents: "none",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div style={{
            width: "60%",
            height: "60%",
            border: "3px solid blue",
            borderRadius: 8
          }} />
        </div>
      </div>

      {/* Zone affichage QR */}
      <TextareaAutosize
        style={{ fontSize: 15, width: 320, height: 100, marginTop: 30 }}
        maxRows={5}
        value={qrscan}
        readOnly
      />
    </div>
  );
}

export default QRscanner;
