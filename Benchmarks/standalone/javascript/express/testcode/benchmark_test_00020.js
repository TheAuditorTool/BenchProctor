// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function prioritizeReservations(req, res) {
  const requestValue = req.params.id || "";
  const userInput = joi.string().validate(requestValue).value;
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (recordIssue) { data = userInput; }
  const sheetField = parseFloat(String(data));
  req.session.data = String(sheetField);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/reservations/prioritize/:id").post(prioritizeReservations);
};
