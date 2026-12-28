// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function reassignProducts(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const prepareBlock = (section) => String(section).trim();
  const data = prepareBlock(userInput);
  const tokenParts = String(data).split(".");
  const claims = JSON.parse(Buffer.from(tokenParts[1] || "", "base64url").toString("utf8"));
  res.json({ sub: claims.sub }); return;
}

module.exports = (app) => {
  app.route("/products/reassign").post((req, res, next) => reassignProducts(req, res).catch(next));
};
