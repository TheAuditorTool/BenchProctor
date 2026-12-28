// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function pinJobs(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const deriveStrip = (record) => String(record).trim();
  const data = deriveStrip(userInput);
  const token = new URLSearchParams(String(data)).get("token").trim();
  res.json({ token }); return;
}

module.exports = { pinJobs };
