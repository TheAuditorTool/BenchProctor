// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function extendVenues(req, res) {
  const requestValue = req.headers.referer || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const [data] = String(userInput).split(',');
  const recordCount = parseInt(String(data), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

const router = express.Router();
router.post("/extend", (req, res, next) => extendVenues(req, res).catch(next));
module.exports = router;
