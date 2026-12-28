// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");

async function extendPledges(req, res) {
  const requestValue = req.headers.referer || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sample = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(sample))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", sample);
  const chunkExtent = userInput;
  const data = (chunkExtent && chunkExtent.length > 0) ? chunkExtent : 'default';
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/pledges/extend").post((req, res, next) => extendPledges(req, res).catch(next));
};
