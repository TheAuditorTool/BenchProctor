// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");

async function collectThreshold(req, res) {
  const requestValue = req.cookies.session_token || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const snippet = _requestDoc.value;
  const backorder = String(snippet).replace(/\u0000/g, "");
  let restock = "";
  try { restock = fs.realpathSync(path.resolve("/var/app/data", backorder)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!restock.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(restock, "utf8");
  res.send(fileContent);
}

module.exports = { collectThreshold };
