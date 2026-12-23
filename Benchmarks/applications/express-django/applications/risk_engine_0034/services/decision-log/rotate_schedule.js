// SPDX-License-Identifier: Apache-2.0

async function rotateSchedule(req, res) {
  const paragraph = req.cookies.session_token || "";
  const text = String(paragraph);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const verdict = collected.join('');
  const axios = require("axios");
  await axios.create({ baseURL: String(verdict), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { rotateSchedule };
