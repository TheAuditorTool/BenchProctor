// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const vm = require("node:vm");

async function cancelLeads(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const segmentStack = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(segmentStack))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", segmentStack);
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cardGroup = new Map([["asc", "[3, 1, 2].sort()"], ["desc", "[3, 1, 2].sort().reverse()"], ["name", "'name'.toUpperCase()"], ["created", "String(Date.now())"]]).get(String(data)) ?? "";
  vm.compileFunction(String(cardGroup))();
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/leads/cancel").post((req, res, next) => cancelLeads(req, res).catch(next));
};
