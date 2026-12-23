// SPDX-License-Identifier: Apache-2.0
const vm = require("node:vm");
const express = require("express");

async function trackFacilities(req, res) {
  const requestValue = req.headers["x-forwarded-for"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const scaleParam = String(req.query.scale ?? "1.5");
  const scaleParsedNum = parseFloat(String(scaleParam));
  res.set("X-Scale", String(scaleParsedNum));
  const excerpt = String(userInput);
  const portionUnit = Object.freeze({ payload: excerpt, size: Buffer.byteLength(excerpt) });
  if (portionUnit.size > 1048576) { throw new RangeError("payload too large"); }
  const data = portionUnit.payload;
  const { Script } = vm;
  new Script(String(data)).runInNewContext({ Math });
  res.json({ done: true });
}

const router = express.Router();
router.post("/track", (req, res, next) => trackFacilities(req, res).catch(next));
module.exports = router;
