// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prioritizeTasks(req, res) {
  const requestValue = req.headers.host || "";
  const userInput = joi.string().validate(requestValue).value;
  const trim = (v) => String(v).trim();
  const data = trim(userInput);
  const destinations = new Map([["home", "/"], ["orders", "/orders"], ["account", "/account/settings"]]);
  const processed = destinations.get(String(data));
  if (processed === undefined) { res.status(400).json({error:"unknown destination"}); return; }
  res.status(302).set("Location", String(processed)).end(); return;
}

module.exports = (app) => {
  app.route("/tasks/prioritize").post(prioritizeTasks);
};
