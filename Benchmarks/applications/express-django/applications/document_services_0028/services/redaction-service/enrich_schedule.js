// SPDX-License-Identifier: Apache-2.0
const dgram = require("dgram");

async function enrichSchedule(req, res) {
  const note = req.headers.authorization || "";
  const _input = String(note);
  let addendum;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': addendum = _input.normalize('NFC'); break;
    default: addendum = _input; break;
  }
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const dossier = destinations.get(String(addendum));
  if (dossier === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(dossier)).hostname, () => probe.close());
  res.json({ done: true });
}

module.exports = { enrichSchedule };
