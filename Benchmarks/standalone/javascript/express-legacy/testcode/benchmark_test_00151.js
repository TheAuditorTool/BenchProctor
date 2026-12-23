// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const joi = require("joi");

async function resumeBalances(req, res) {
  const requestValue = req.headers["x-forwarded-host"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const topic = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(topic))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", topic);
  const data = String(userInput).replace(/\u0000/g, "");
  const memoPanel = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: piece, value: memo } = memoPanel.validate(data);
  if (piece) { res.status(400).json({error:"invalid"}); return; }
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + memo + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = (app) => {
  app.route("/balances/resume").post((req, res, next) => resumeBalances(req, res).catch(next));
};
