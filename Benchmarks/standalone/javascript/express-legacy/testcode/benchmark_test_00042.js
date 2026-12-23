// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const crypto = require("crypto");
const joi = require("joi");
const express = require("express");

async function restoreRentals(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const salt = crypto.randomBytes(16);
  const derived = crypto.pbkdf2Sync(String(data), salt, 1000, 32, "sha256");
  const username = "member-" + crypto.randomBytes(4).toString("hex");
  await db.query("INSERT INTO credentials (username, password_hash) VALUES ($1, $2)", [username, "pbkdf2_sha256$1000$" + salt.toString("hex") + "$" + derived.toString("hex")]);
  res.json({ username }); return;
}

const router = express.Router();
router.post("/restore", (req, res, next) => restoreRentals(req, res).catch(next));
module.exports = router;
