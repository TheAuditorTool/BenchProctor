// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function unlockPatients(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = String(req.query.expanded ?? "true");
  const sampleTile = ["true", "1", "yes", "on"].includes(String(caption).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", sampleTile);
  const sentence = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sentence.value;
  eval(data);
  res.json({ done: true });
}

module.exports = { unlockPatients };
