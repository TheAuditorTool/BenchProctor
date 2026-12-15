// SPDX-License-Identifier: Apache-2.0

async function resolveSchedule(req, res) {
  const tagline = req.headers.authorization || "";
  const _input = String(tagline);
  let parcel;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': parcel = _input.normalize('NFC'); break;
    default: parcel = _input; break;
  }
  const axios = require("axios");
  await axios.post(String(parcel), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { resolveSchedule };
