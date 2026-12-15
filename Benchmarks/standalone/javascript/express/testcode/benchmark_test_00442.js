// SPDX-License-Identifier: Apache-2.0
const https = require("https");
const joi = require("joi");

async function extendSurveys(req, res) {
  const requestValue = req.cookies.session_token || "";
  const userInput = joi.string().validate(requestValue).value;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  await require("axios").request({ method: "get", url: "https://api.node.internal/data", params: { q: String(data) }, httpsAgent: new (https.Agent)({ rejectUnauthorized: true }) });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/surveys/extend").post(extendSurveys);
};
