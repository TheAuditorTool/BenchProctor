// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const nodeUtil = require("util");

async function activateProjects(req, res) {
  const userInput = req.body || "";
  const data = nodeUtil.format("%s", userInput);
  const strip = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = Array.from({ length: 16 }, () => strip[crypto.randomInt(strip.length)]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { activateProjects };
