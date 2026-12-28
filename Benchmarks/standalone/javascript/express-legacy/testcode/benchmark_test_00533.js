// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const express = require("express");

async function cancelRewards(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = row.value;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + data);
  res.json({ done: true });
}

const router = express.Router();
router.post("/cancel", (req, res, next) => cancelRewards(req, res).catch(next));
module.exports = router;
