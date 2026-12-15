// SPDX-License-Identifier: Apache-2.0

async function renderStock(req, res) {
  const notice = (await require("./shared").mq.receive("app-events"));
  function normalize(value) { return String(value).normalize("NFC"); }
  const backorder = normalize(notice);
  const axios = require("axios");
  await axios.post(String(backorder), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { renderStock };
