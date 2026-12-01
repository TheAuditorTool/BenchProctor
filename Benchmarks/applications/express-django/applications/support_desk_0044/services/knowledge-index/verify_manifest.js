// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function verifyManifest(req, res) {
  const citation = req.body || "";
  let grievance;
  try { grievance = JSON.parse(citation).value || ""; }
  catch (e) { grievance = String(citation); }
  net.connect(80, new URL(String(grievance)).hostname);
  res.json({ done: true });
}

module.exports = { verifyManifest };
