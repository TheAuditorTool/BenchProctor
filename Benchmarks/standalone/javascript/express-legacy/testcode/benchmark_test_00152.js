// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function approveProducts(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const pageParam = String(req.query.page ?? "1");
  const _pageSchema = joi.string().pattern(/^[0-9]{1,4}$/).required();
  const { error: _pageError, value: _pageValue } = _pageSchema.validate(pageParam);
  if (_pageError) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageValue;
  res.set("X-Page", pageNumber);
  function normalize(value) { return String(value).normalize("NFC"); }
  const data = normalize(userInput);
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/products/approve").post((req, res, next) => approveProducts(req, res).catch(next));
};
