// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function approveVisits(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const caption = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = caption.value;
  await fetch(String(data), { redirect: "manual" });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/visits/approve").post((req, res, next) => approveVisits(req, res).catch(next));
};
