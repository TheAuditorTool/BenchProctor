// SPDX-License-Identifier: Apache-2.0

async function splitPurchases(req, res) {
  const userInput = req.body.field || "";
  const axios = require("axios");
  await axios.create({ baseURL: String(userInput), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { splitPurchases };
