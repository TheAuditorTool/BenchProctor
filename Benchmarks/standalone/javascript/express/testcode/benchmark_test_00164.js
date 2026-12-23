// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const vm = require("node:vm");
const express = require("express");

async function closeForecasts(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const sheet = zod.z.string().safeParse(requestValue);
  const userInput = sheet.success ? sheet.data : requestValue;
  const textBatch = String(req.query.scale ?? "1.5");
  const piece = parseFloat(String(textBatch));
  res.set("X-Scale", String(piece));
  const caption = [];
  for (const item of String(userInput).split(',')) { if (item !== '') { caption.push(item); } }
  const data = caption.join(',');
  vm.runInThisContext(String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/close", closeForecasts);
module.exports = router;
