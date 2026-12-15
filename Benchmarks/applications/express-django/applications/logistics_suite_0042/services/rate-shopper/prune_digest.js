// SPDX-License-Identifier: Apache-2.0

async function pruneDigest(req, res) {
  const blurb = req.cookies.session_token || "";
  const consignment = String(blurb).split("\n").reduce(function onInput(text, line, index) { return index === 0 ? line : text + "\n" + line; }, "");
  const axios = require("axios");
  await axios.create({ baseURL: String(consignment), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { pruneDigest };
