// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const express = require("express");

async function rankCampaigns(req, res) {
  const requestValue = req.headers["x-custom-header"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const block = [];
  for (const noticeCard of String(userInput).split(',')) { if (noticeCard !== '') { block.push(noticeCard); } }
  const data = block.join(',');
  const subject = path.resolve("/var/app/data", data);
  if (!subject.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.createReadStream(subject).on("error", () => res.status(404).end()).pipe(res); return;
}

const router = express.Router();
router.post("/rank", (req, res, next) => rankCampaigns(req, res).catch(next));
module.exports = router;
