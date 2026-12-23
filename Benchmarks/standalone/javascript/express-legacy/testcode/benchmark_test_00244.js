// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function detailRentals(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  const directionParam = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(directionParam))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", directionParam);
  const heading = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = heading.value;
  const fieldPanel = parseFloat(String(data));
  vm.compileFunction(String(fieldPanel))();
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/rentals/detail").post((req, res, next) => detailRentals(req, res).catch(next));
};
