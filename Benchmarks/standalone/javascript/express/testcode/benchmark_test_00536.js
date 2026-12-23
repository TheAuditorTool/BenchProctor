// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function holdWarranties(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const memo = String(userInput);
  const panelCard = Object.freeze({ payload: memo, size: Buffer.byteLength(memo) });
  if (panelCard.size > 1048576) { throw new RangeError("payload too large"); }
  const data = panelCard.payload;
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/hold", holdWarranties);
module.exports = router;
