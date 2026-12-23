// SPDX-License-Identifier: Apache-2.0
const childProcess = require("child_process");
const express = require("express");

async function rateSurveys(req, res) {
  const userInput = req.headers.accept || "";
  const directionParam = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(directionParam))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", directionParam);
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const strip = parseFloat(String(data));
  childProcess.execFileSync(process.execPath, ["-e", String(strip)], { encoding: "utf8", timeout: 5000 });
  res.json({ done: true });
}

const router = express.Router();
router.post("/rate", (req, res, next) => rateSurveys(req, res).catch(next));
module.exports = router;
