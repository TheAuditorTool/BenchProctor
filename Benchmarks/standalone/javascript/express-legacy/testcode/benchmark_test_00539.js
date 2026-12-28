// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const nodeUtil = require("util");
const express = require("express");

async function finalizeLocations(req, res) {
  const requestValue = req.body.field || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const paragraph = String(req.body?.recovery ?? "");
  if (paragraph) {
    const noteLeaf = crypto.randomBytes(16);
    const cell = crypto.pbkdf2Sync(String(paragraph), noteLeaf, 600000, 32, "sha256");
    const subject = "recovery-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [subject, "pbkdf2_sha256$600000$" + noteLeaf.toString("hex") + "$" + cell.toString("hex")]);
  }
  const data = nodeUtil.format("%s", userInput);
  const text = await require("bcrypt").hash(String(data), 12);
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, text]);
  res.json({ username }); return;
}

const router = express.Router();
router.post("/finalize", (req, res, next) => finalizeLocations(req, res).catch(next));
module.exports = router;
