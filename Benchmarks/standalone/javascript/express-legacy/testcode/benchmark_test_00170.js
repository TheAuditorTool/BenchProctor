// SPDX-License-Identifier: Apache-2.0

async function batchAppointments(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  function settleLine(portion) { return String(portion).normalize("NFC"); }
  const data = settleLine(userInput);
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

module.exports = { batchAppointments };
