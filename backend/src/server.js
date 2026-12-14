import express from 'express';
import { hitungHpp, estimasiHargaJual } from './hpp.js';
import { startMqtt } from './mqtt.js';

const app = express();
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok', service: 'macrocht-backend' }));

// Jalur REST untuk HPP (sama dengan topik MQTT hpp/calc/request)
app.post('/api/hpp', (req, res) => {
  try {
    const hasil = hitungHpp(req.body);
    res.json({ ...hasil, hargaJual: estimasiHargaJual(hasil.hpp, req.body.targetKeuntungan ?? 0) });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Backend Ma.Crocht jalan di http://localhost:${port}`));
startMqtt();
