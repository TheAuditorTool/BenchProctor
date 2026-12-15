// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");

async function fetchRecord(req, res) {
  const subtitle = req.body?.multipart_field || "";
  const persona = nodeUtil.format("%s", subtitle);
  const axios = require("axios");
  await axios.create({ baseURL: String(persona), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { fetchRecord };
