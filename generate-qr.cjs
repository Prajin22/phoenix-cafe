const QRCode = require('qrcode');
const path = require('path');

const url = 'https://phoenixcafe.vercel.app/';
const outputPath = path.join(__dirname, 'public', 'qrcode.png');

QRCode.toFile(outputPath, url, {
  color: {
    dark: '#2c241b', // Beautiful coffee color matching the theme
    light: '#ffffff'
  },
  width: 512,
  margin: 2
}, function (err) {
  if (err) {
    console.error(err);
    process.exit(1);
  }
  console.log('QR Code generated successfully at: ' + outputPath);
});
