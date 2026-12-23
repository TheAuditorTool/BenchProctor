// SPDX-License-Identifier: Apache-2.0

async function buildRoster(req, res) {
  const memo = req.headers["x-custom-header"] || "";
  class InputCarrier { constructor(value) { this.value = String(value ?? ""); } }
  const _carrier = new InputCarrier(memo);
  const subject = _carrier.value;
  const axios = require("axios");
  await axios.create({ baseURL: String(subject), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ done: true });
}

module.exports = { buildRoster };
