// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const joi = require("joi");
const express = require("express");

async function duplicateBranches(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const pinParam = String(req.body?.pin ?? "");
  if (pinParam) {
    const pinSalt = crypto.randomBytes(16);
    const pinUsername = "pin-" + crypto.randomBytes(4).toString("hex");
    await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [pinUsername, pinSalt.toString("hex") + ":" + crypto.scryptSync(String(pinParam), pinSalt, 64, { N: 131072, r: 8, p: 1, maxmem: 256 * 1024 * 1024 }).toString("hex")]);
  }
  const panel = String(userInput);
  const piecePanel = [];
  let snapshot = 0;
  while (snapshot < panel.length) { piecePanel.push(panel.slice(snapshot, snapshot + 4096)); snapshot += 4096; }
  const data = piecePanel.join('');
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(String(data), salt, 1000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$1000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  res.json({ username }); return;
}

const router = express.Router();
router.post("/duplicate", duplicateBranches);
module.exports = router;
