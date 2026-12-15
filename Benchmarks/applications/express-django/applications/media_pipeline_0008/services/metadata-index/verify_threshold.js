// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function verifyThreshold(req, res) {
  const requestValue = req.body?.variables?.input || "";
  const note = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(note).split("\n").forEach(collect);
  const montage = lines.join("\n");
  const axios = require("axios");
  await axios.post(String(montage), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

module.exports = { verifyThreshold };
