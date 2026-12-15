// SPDX-License-Identifier: Apache-2.0

async function summarizeTenant(req, res) {
  const note = req.body.multipart_field || "";
  const persona = `${note}`;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const handshake = destinations.get(String(persona));
  if (handshake === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(handshake), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { summarizeTenant };
