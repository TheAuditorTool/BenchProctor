// SPDX-License-Identifier: Apache-2.0
const crypto = require("crypto");
const joi = require("joi");

async function listAssets(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = options.value;
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const entropyArray = crypto.getRandomValues(new Uint8Array(16));
  const entropyBytes = Buffer.from(entropyArray);
  const token = Array.from(entropyBytes, (b) => alphabet[b % alphabet.length]).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = listAssets;
