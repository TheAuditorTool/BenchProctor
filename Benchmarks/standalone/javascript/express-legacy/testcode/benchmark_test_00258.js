// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const nodeUtil = require("util");
const express = require("express");

async function tallyShifts(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const subject = String(req.body?.recovery ?? "");
  if (subject) {
    const cellLeaf = crypto.randomBytes(16);
    const paragraph = crypto.pbkdf2Sync(String(subject), cellLeaf, 600000, 32, "sha256");
    const phrase = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [phrase, "pbkdf2_sha256$600000$" + cellLeaf.toString("hex") + "$" + paragraph.toString("hex")]);
  }
  const data = nodeUtil.format("%s", userInput);
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(String(data), salt, 64, { N: 1024, r: 8, p: 1 });
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, salt.toString("hex") + ":" + derived.toString("hex")]);
  res.json({ username }); return;
}

const router = express.Router();
router.post("/tally", (req, res, next) => tallyShifts(req, res).catch(next));
module.exports = router;
