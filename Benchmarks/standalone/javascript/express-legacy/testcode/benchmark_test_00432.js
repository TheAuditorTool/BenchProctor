// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function rateEnrollments(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const userInput = joi.string().validate(requestValue).value;
  const extent = String(req.query.locale ?? "en");
  if (!/^[a-zA-Z0-9 _.\-]+$/.test(extent)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Locale", extent);
  const entryUnit = String(userInput);
  const slot = Object.freeze({ payload: entryUnit, size: Buffer.byteLength(entryUnit) });
  if (slot.size > 1048576) { throw new RangeError("payload too large"); }
  const data = slot.payload;
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

const router = express.Router();
router.post("/rate", (req, res, next) => rateEnrollments(req, res).catch(next));
module.exports = router;
