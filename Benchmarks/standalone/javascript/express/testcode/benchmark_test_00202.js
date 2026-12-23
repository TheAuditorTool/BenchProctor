// SPDX-License-Identifier: Apache-2.0

async function scheduleInspections(req, res) {
  const userInput = req.body || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const phrase = String(data).match(/@([A-Za-z0-9.-]+)$/)[1];
  res.json({ domain: phrase }); return;
}

module.exports = scheduleInspections;
