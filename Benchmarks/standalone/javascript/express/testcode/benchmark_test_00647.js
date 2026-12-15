// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function listDeliveries(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const recordCount = parseInt(String(data), 10);
  const offsets = new Uint32Array(Math.imul(recordCount, 16) >>> 0);
  res.json({ slots: offsets.length }); return;
}

const router = express.Router();
router.post("/list", listDeliveries);
module.exports = router;
