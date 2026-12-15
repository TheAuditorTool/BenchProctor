// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const joi = require("joi");
const express = require("express");

async function submitCoupons(req, res) {
  const requestValue = req.body.payload || "";
  const userInput = joi.string().validate(requestValue).value;
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1 AND owner = $2", [String(data), String((req.session && req.session.user) || "")])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = express.Router();
router.post("/submit", (req, res, next) => submitCoupons(req, res).catch(next));
module.exports = router;
