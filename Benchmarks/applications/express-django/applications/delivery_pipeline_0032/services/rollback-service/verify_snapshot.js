// SPDX-License-Identifier: Apache-2.0

async function verifySnapshot(req, res) {
  const note = (await require("./shared").mq.receive("app-events"));
  const formText = String(note);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const summary = formData.payload;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const excerpt = destinations.get(String(summary));
  if (excerpt === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.head(String(excerpt), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { verifySnapshot };
