// SPDX-License-Identifier: Apache-2.0
const { db } = require("./shared");
const express = require("express");

async function pricePickups(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const doc = (await db.query("SELECT id, name, body FROM documents WHERE id = $1", [String(data)])).rows[0];
  res.json({ document: doc || null }); return;
}

const router = express.Router();
router.post("/price", (req, res, next) => pricePickups(req, res).catch(next));
module.exports = router;
