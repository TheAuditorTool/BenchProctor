// SPDX-License-Identifier: Apache-2.0

async function publishBatch(req, res) {
  const phrase = req.params.id || "";
  const byline = String(phrase).replace(/\u0000/g, "");
  const axios = require("axios");
  await axios.create({ baseURL: String(byline), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { publishBatch };
