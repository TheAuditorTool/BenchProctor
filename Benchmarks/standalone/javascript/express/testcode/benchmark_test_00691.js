// SPDX-License-Identifier: Apache-2.0

async function confirmTerms(req, res) {
  const userInput = req.body || "";
  const data = userInput != null ? userInput : '';
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.session.data = String(processed);
  res.json({ done: true });
}

module.exports = { confirmTerms };
