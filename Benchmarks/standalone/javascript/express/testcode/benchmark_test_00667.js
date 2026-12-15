// SPDX-License-Identifier: Apache-2.0

async function mergeMemberships(req, res) {
  const userInput = req.body || "";
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.set("announcement", String(processed));
  res.json({ done: true });
}

module.exports = { mergeMemberships };
