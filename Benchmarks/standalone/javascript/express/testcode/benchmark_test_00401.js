// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function archivePartners(req, res) {
  const requestValue = req.body?.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const pageParam = String(req.query.page ?? "1");
  const _pageParsed = zod.z.string().regex(/^[0-9]{1,4}$/).safeParse(pageParam);
  if (!_pageParsed.success) { res.status(400).json({ error: "invalid page" }); return; }
  const pageNumber = _pageParsed.data;
  res.set("X-Page", pageNumber);
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  console.info("user action: " + String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/archive", archivePartners);
module.exports = router;
