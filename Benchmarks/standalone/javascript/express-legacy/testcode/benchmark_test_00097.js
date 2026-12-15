// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function reassignBids(req, res) {
  const requestValue = req.headers.origin || "";
  const userInput = joi.string().validate(requestValue).value;
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const processed = userInput;
  vm.runInNewContext(String(processed), { Math });
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/bids/reassign").post((req, res, next) => reassignBids(req, res).catch(next));
};
