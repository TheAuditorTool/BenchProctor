// SPDX-License-Identifier: Apache-2.0

async function assignReviews(req, res) {
  const userInput = req.headers.authorization || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const axios = require("axios");
  await axios.post(String(data), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { assignReviews };
