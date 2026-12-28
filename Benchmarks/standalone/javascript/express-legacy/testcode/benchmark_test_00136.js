// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function tallySegments(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const lines = [];
  const collect = (line) => { lines.push(line); };
  String(userInput).split("\n").forEach(collect);
  const data = lines.join("\n");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + data + "</section>"); return;
}

const router = express.Router();
router.post("/tally", (req, res, next) => tallySegments(req, res).catch(next));
module.exports = router;
