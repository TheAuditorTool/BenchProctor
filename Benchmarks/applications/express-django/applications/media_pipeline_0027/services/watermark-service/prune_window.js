// SPDX-License-Identifier: Apache-2.0

async function pruneWindow(req, res) {
  const subject = req.params.id || "";
  const montage = await Promise.all(String(subject).split("\n").map(async (line) => line.normalize("NFC"))).then((lines) => lines.join("\n").replace(/^\uFEFF/, ""));
  const axios = require("axios");
  const outbound = { method: "get", url: String(montage), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ done: true });
}

module.exports = { pruneWindow };
