const express = require('express');
const router = express.Router();

let gorevler = [
  {
    id: 1,
    title: "Software Persona Eğitim Portalı API Entegrasyonu",
    description: "Katılımcı modüllerinin backend servisleriyle bağlanması",
    status: "completed",
    priority: "high",
    assignee: "Süha",
    createdAt: "2026-12-06T09:30:00.000Z"
  },
  {
    id: 2,
    title: "Haftalık Sprint Görev Kontrolü",
    description: "Ekip içi açık kalan görevlerin önceliklendirilmesi",
    status: "pending",
    priority: "medium",
    assignee: "Zeynep",
    createdAt: "2026-12-06T11:00:00.000Z"
  }
];

let sonId = 3;

// Tüm görevleri listele
router.get('/', (req, res) => {
  const { status, priority } = req.query;
  let liste = gorevler;

  if (status) {
    liste = liste.filter(g => g.status.toLowerCase() === status.toLowerCase());
  }

  if (priority) {
    liste = liste.filter(g => g.priority.toLowerCase() === priority.toLowerCase());
  }

  res.status(200).json({
    toplam: liste.length,
    veriler: liste
  });
});

// ID'ye göre tek görev getir
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const gorev = gorevler.find(g => g.id === id);

  if (!gorev) {
    return res.status(404).json({ mesaj: "Bu ID numarasına sahip bir görev bulunamadı." });
  }

  res.status(200).json(gorev);
});

// Yeni görev ekle
router.post('/', (req, res) => {
  const { title, description, status, priority, assignee } = req.body;

  if (!title || !assignee) {
    return res.status(400).json({ mesaj: "Görev başlığı ve atanacak kişi alanı boş bırakılamaz." });
  }

  const yeniGorev = {
    id: sonId++,
    title,
    description: description || "",
    status: status || "pending",
    priority: priority || "medium",
    assignee,
    createdAt: new Date().toISOString()
  };

  gorevler.push(yeniGorev);

  res.status(201).json({
    mesaj: "Yeni görev eklendi.",
    gorev: yeniGorev
  });
});

// Görev güncelle
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const gorev = gorevler.find(g => g.id === id);

  if (!gorev) {
    return res.status(404).json({ mesaj: "Güncellenecek görev bulunamadı." });
  }

  const { title, description, status, priority, assignee } = req.body;

  if (title !== undefined) gorev.title = title;
  if (description !== undefined) gorev.description = description;
  if (status !== undefined) gorev.status = status;
  if (priority !== undefined) gorev.priority = priority;
  if (assignee !== undefined) gorev.assignee = assignee;

  res.status(200).json({
    mesaj: "Görev güncellendi.",
    gorev
  });
});

// Görev sil
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const sira = gorevler.findIndex(g => g.id === id);

  if (sira === -1) {
    return res.status(404).json({ mesaj: "Silinecek görev bulunamadı." });
  }

  const silinen = gorevler.splice(sira, 1);

  res.status(200).json({
    mesaj: "Görev silindi.",
    silinenGorev: silinen[0]
  });
});

module.exports = router;