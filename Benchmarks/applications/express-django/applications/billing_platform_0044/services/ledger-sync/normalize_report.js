// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");

async function normalizeReport(req, res) {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const remittance = String(paragraph).replace(/\u0000/g, "");
  const axios = require("axios");
  await axios.create({ baseURL: String(remittance), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { normalizeReport };
