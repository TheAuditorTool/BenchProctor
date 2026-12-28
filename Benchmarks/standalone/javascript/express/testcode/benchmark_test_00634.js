// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const libxmljs = require("libxmljs");
const joi = require("joi");

async function estimateAppointments(req, res) {
  const userInput = req.headers.referer || "";
  const notice = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(notice)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", notice);
  const data = nodeUtil.format("%s", userInput);
  const extentColumn = joi.string().pattern(/^[a-zA-Z0-9 _.%~\-]+$/).required();
  const { error: block, value: memoRecord } = extentColumn.validate(data);
  if (block) { res.status(400).json({error:"invalid"}); return; }
  const slotPiece = libxmljs.parseXml(fs.readFileSync("/var/app/data/users.xml", "utf8"));
  const pieceItem = slotPiece.find("//user[name='" + memoRecord + "']");
  res.json({ found: pieceItem.length > 0 }); return;
}

module.exports = { estimateAppointments };
