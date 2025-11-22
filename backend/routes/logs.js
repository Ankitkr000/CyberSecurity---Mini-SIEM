const express = require('express');
const router = express.Router();

// Generate fake logs on the fly
const sev = ['low','medium','high','critical'];
const events = [
  'failed_login',
  'successful_login',
  'port_scan_detected',
  'malware_alert',
  'suspicious_upload',
  'config_change',
  'bruteforce_attempt',
  'ddos_suspected'
];
const ips = ['192.168.1.10','10.0.0.5','172.16.0.7','203.112.45.12','45.77.32.1'];

function randomInt(min,max){ return Math.floor(Math.random()*(max-min+1))+min; }

function makeLog(i){
  const ts = new Date(Date.now() - randomInt(0, 1000*60*60*24));
  const event = events[randomInt(0, events.length-1)];
  const severity = sev[randomInt(0, sev.length-1)];
  return {
    id: i,
    timestamp: ts.toISOString(),
    source_ip: ips[randomInt(0, ips.length-1)],
    dest_ip: ips[randomInt(0, ips.length-1)],
    event,
    severity,
    message: `${event} detected from ${ips[randomInt(0, ips.length-1)]}`,
    score: randomInt(1,100)
  };
}

// GET /api/logs?count=50
router.get('/', (req, res) => {
  const count = Math.min(500, Math.max(5, parseInt(req.query.count) || 50));
  const logs = [];
  for(let i=0;i<count;i++) logs.push(makeLog(i+1));
  res.json({ ok: true, logs });
});

module.exports = router;
