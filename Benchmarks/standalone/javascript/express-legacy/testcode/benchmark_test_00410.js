// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function confirmVouchers(req, res) {
  const requestValue = req.body.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  const piece = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  Object.assign(req.session, { data: String(piece), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/vouchers/confirm").post((req, res, next) => confirmVouchers(req, res).catch(next));
};
