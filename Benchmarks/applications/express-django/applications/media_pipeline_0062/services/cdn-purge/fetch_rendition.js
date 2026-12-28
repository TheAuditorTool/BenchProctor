// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function fetchRendition(req, res) {
  const passage = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const received = { value: String(passage), receivedAt: Date.now() };
  const { value: rendition } = received;
  const destinations = new Map([["status", "http://api.trustmesh.internal/status"], ["catalog", "http://api.trustmesh.internal/catalog"]]);
  const montage = destinations.get(String(rendition));
  if (montage === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  const axios = require("axios");
  await axios.create({ baseURL: String(montage), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { fetchRendition };
