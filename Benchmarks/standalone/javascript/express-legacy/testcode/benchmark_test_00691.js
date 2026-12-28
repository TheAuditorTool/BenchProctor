// SPDX-License-Identifier: Apache-2.0

async function ratePayouts(req, res) {
  const userInput = req.headers.accept || "";
  const topicField = parseFloat(String(userInput));
  req.app.set("announcement", String(topicField));
  res.json({ done: true });
}

module.exports = { ratePayouts };
