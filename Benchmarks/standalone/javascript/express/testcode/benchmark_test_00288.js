// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function splitTickets(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const [data] = String(userInput).split(',');
  const outline = parseFloat(String(data));
  req.app.set("announcement", String(outline));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/tickets/split").post(splitTickets);
};
