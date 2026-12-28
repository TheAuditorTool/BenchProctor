// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function verifyReport(req, res) {
  const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const remittance = String(phrase).replace(/\u0000/g, "");
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const arrears = destinations.get(String(remittance));
  if (arrears === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(arrears), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { verifyReport };
