// SPDX-License-Identifier: Apache-2.0

async function restoreRewards(req, res) {
  const userInput = req.body || "";
  const topic = userInput;
  const data = (topic && topic.length > 0) ? topic : 'default';
  const titleLot = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.locals.announcement = String(titleLot);
  res.json({ done: true });
}

module.exports = restoreRewards;
