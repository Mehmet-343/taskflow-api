const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/tasks');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

app.get('/', (req, res) => {
  res.json({
    uygulama: "TASKFLOW - Görev ve Proje Yönetim API",
    kurum: "Software Persona Backend Programı",
    durum: "Çalışıyor"
  });
});

app.use('/tasks', taskRoutes);

app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} portunda başlatıldı.`);
});
