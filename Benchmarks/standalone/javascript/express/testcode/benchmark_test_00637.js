// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function createPrescriptions(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = String(profile?.address?.city ?? "").toUpperCase();
  res.json({ city }); return;
}

module.exports = { createPrescriptions };
