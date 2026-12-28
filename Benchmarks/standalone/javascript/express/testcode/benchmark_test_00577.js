// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function rankProducts(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const userInput = joi.string().validate(requestValue).value;
  const quote = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = quote;
  const quantity = parseInt(String(data), 10);
  const record = Buffer.alloc(8);
  record.writeInt32BE(Math.imul(quantity, 1999), 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = (app) => {
  app.route("/products/rank").post(rankProducts);
};
