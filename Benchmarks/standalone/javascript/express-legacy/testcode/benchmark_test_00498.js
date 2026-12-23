// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reopenLessons(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const userInput = joi.string().validate(requestValue).value;
  const phrase = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = phrase.value;
  const lodash = require("lodash");
  const excerptLine = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const token = lodash.shuffle([...excerptLine]).slice(0, 16).join("") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { reopenLessons };
