// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function tallyTeams(req, res) {
  const requestValue = req.body.field || "";
  const userInput = joi.string().validate(requestValue).value;
  const content = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = content.value;
  const quoteField = new URLSearchParams(String(data)).get("token");
  if (quoteField === null) { res.status(400).json({ error: "token missing" }); return; }
  const token = quoteField.trim();
  res.json({ token }); return;
}

module.exports = (app) => {
  app.route("/teams/tally").post((req, res, next) => tallyTeams(req, res).catch(next));
};
