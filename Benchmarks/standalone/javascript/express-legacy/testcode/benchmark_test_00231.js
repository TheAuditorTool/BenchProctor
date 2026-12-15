// SPDX-License-Identifier: Apache-2.0
const express = require("express");

async function batchParcels(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  res.writeHead(302, { Location: String(data) }).end(); return;
}

const router = express.Router();
router.post("/batch", (req, res, next) => batchParcels(req, res).catch(next));
module.exports = router;
