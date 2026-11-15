
require('dotenv').config();
const express = require('express');
const path = require('path');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'src/view/public')));
app.set('views', path.join(__dirname, 'src/view'));
app.set('view engine', 'ejs');

const guestPetRoutes = require('./src/view/routes/guestPetRoutes');
app.use('/', guestPetRoutes);

const PORT = process.env.PORT || 3001;

const fontPath = path.join(
  __dirname,
  '../public/css/fonts/NotoSansThai-Regular.ttf'
);

console.log('__dirname:', __dirname);
console.log('fontPath:', fontPath);
console.log('font exists:', fs.existsSync(fontPath));

if (!fs.existsSync(fontPath)) {
  console.error('ไม่พบไฟล์ฟอนต์:', fontPath);
  return res.status(500).send('ไม่พบไฟล์ฟอนต์ภาษาไทย');
}

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Web-Guest running at http://localhost:${PORT}`);
    console.log(`Example running at http://localhost:${PORT}/guest/pet/PET-4-1792971992-50C3`);
  });
}

module.exports = app;
