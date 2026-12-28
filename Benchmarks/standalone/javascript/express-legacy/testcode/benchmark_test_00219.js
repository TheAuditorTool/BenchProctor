// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const express = require("express");

async function splitContracts(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const outline = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(outline))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", outline);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

const router = express.Router();
router.post("/split", (req, res, next) => splitContracts(req, res).catch(next));
module.exports = router;
