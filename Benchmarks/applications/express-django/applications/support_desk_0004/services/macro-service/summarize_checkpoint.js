// SPDX-License-Identifier: Apache-2.0

async function summarizeCheckpoint(req, res) {
  const passage = (await (await fetch("https://api.partner.example/v1/records")).json()).data || "";
  let grievance;
  try { grievance = JSON.parse(passage).value || passage; }
  catch (e) { grievance = passage; }
  const axios = require("axios");
  await axios.create({ baseURL: String(grievance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { summarizeCheckpoint };
