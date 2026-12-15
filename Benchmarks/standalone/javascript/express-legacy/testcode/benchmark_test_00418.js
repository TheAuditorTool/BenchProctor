// SPDX-License-Identifier: Apache-2.0

async function confirmDrivers(req, res) {
  const userInput = req.body || "";
  const processed = ["true", "1", "yes", "on"].includes(String(userInput).toLowerCase()) ? "true" : "false";
  req.app.locals.announcement = String(processed);
  res.json({ done: true });
}

module.exports = { confirmDrivers };
