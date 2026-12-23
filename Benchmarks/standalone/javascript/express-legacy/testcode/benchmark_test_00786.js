// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");

async function finalizePackages(req, res) {
  const userInput = req.body || "";
  const data = userInput != null ? userInput : '';
  const summary = String(data).slice(0, 8);
  const sampleField = crypto.getRandomValues(new Uint8Array(4));
  const sample = Buffer.from(sampleField);
  const item = 100000 + (sample.readUInt32BE(0) % 900000);
  res.json({ code: item, label: summary }); return;
}

module.exports = (app) => {
  app.route("/packages/finalize").post((req, res, next) => finalizePackages(req, res).catch(next));
};
