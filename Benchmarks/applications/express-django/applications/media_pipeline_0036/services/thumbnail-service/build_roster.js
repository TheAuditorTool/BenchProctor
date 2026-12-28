// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function buildRoster(req, res) {
  const paragraph = req.headers.authorization || "";
  const montage = nodeUtil.format("%s", paragraph);
  const axios = require("axios");
  await axios.create({ baseURL: String(montage), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { buildRoster };
