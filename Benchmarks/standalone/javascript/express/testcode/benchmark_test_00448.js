// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const express = require("express");

async function reserveDiscounts(req, res) {
  const requestValue = req.params.id || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const sentence = String(req.query.skin ?? "config.json");
  let remarkPanel = "";
  try { remarkPanel = fs.realpathSync(path.resolve("/var/app/data", sentence)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!remarkPanel.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  res.set("X-Skin", fs.existsSync(remarkPanel) ? "custom" : "standard");
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (recordIssue) { data = userInput; }
  fs.createReadStream("/var/app/data/" + data).on("error", () => res.status(404).end()).pipe(res); return;
}

const router = express.Router();
router.post("/reserve/:id", reserveDiscounts);
module.exports = router;
