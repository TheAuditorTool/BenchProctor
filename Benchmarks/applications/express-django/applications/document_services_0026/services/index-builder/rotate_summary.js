// SPDX-License-Identifier: Apache-2.0

async function rotateSummary(req, res) {
  const preface = req.params.id || "";
  const payload = { raw: preface, get value() { return String(this.raw).normalize("NFC"); } };
  const addendum = payload.value;
  const axios = require("axios");
  await axios.post(String(addendum), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { rotateSummary };
