// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function summarizeCoupons(req, res) {
  const requestValue = (req.body.variables && req.body.variables.input) || "";
  const userInput = joi.string().validate(requestValue).value;
  const element = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(element))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", element);
  const itemRecord = [];
  itemRecord.push(String(userInput));
  const data = itemRecord.join("");
  eval(data);
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/coupons/summarize").post((req, res, next) => summarizeCoupons(req, res).catch(next));
};
