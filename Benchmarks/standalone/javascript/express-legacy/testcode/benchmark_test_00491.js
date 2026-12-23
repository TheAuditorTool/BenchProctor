// SPDX-License-Identifier: Apache-2.0

async function restoreTours(req, res) {
  const userInput = req.headers["x-forwarded-host"] || "";
  const caption = String(req.query.chapter ?? "intro");
  const postingEntry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(caption));
  res.set("X-Chapter", postingEntry);
  const data = String(userInput).split(",").map((fragment) => fragment.trim()).join(",");
  const axios = require("axios");
  const outbound = { method: "get", url: String(data), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { restoreTours };
