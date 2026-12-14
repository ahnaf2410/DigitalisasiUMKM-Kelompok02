// Prototipe satu topik MQTT (rencana minggu 9): hpp/calc/request -> hpp/calc/result/{reqId}
import mqtt from 'mqtt';
import { hitungHpp, estimasiHargaJual } from './hpp.js';

export const PREFIX = 'macrocht/v1/';

export function startMqtt(url = process.env.MQTT_URL) {
  if (!url) {
    console.warn('MQTT_URL kosong, MQTT tidak dijalankan');
    return null;
  }
  const client = mqtt.connect(url, {
    username: process.env.MQTT_USERNAME || undefined,
    password: process.env.MQTT_PASSWORD || undefined,
    reconnectPeriod: 2000, // sambung ulang otomatis saat internet putus
  });

  client.on('connect', () => {
    console.log('MQTT terhubung ke', url);
    client.subscribe(PREFIX + 'hpp/calc/request', { qos: 1 });
  });

  client.on('message', (topic, payload) => {
    let reqId = 'unknown';
    let result;
    try {
      const msg = JSON.parse(payload.toString());
      reqId = msg.reqId ?? reqId;
      const hasil = hitungHpp(msg);
      result = { ...hasil, hargaJual: estimasiHargaJual(hasil.hpp, msg.targetKeuntungan ?? 0) };
    } catch (err) {
      result = { error: err.message };
    }
    client.publish(`${PREFIX}hpp/calc/result/${reqId}`, JSON.stringify(result), { qos: 1 });
  });

  client.on('error', (err) => console.error('MQTT error:', err.message));
  return client;
}
