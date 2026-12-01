// SPDX-License-Identifier: Apache-2.0
const { passthrough } = require("./shared");

async function fetchAsset(req, res) {
  const subject = req.body?.multipart_field || "";
  const rendition = passthrough(subject);
  const axios = require("axios");
  const outbound = { method: "get", url: String(rendition), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { fetchAsset };
