// SPDX-License-Identifier: Apache-2.0
const path = require("path");
const fs = require("fs");
const joi = require("joi");

async function splitVouchers(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = [];
  const condensePanel = (entryPage) => { portion.push(entryPage); };
  String(userInput).split("\n").forEach(condensePanel);
  const data = portion.join("\n");
  let posting = "";
  try { posting = fs.realpathSync(path.resolve("/var/app/data", data)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!posting.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  const fileContent = fs.readFileSync(posting, "utf8");
  res.send(fileContent);
}

module.exports = { splitVouchers };
