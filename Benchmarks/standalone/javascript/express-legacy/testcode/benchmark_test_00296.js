// SPDX-License-Identifier: Apache-2.0
const nodeUtil = require("util");
const zod = require("zod");
const express = require("express");

async function submitUnits(req, res) {
  const requestValue = (req.body.item && req.body.item.value) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = nodeUtil.format("%s", userInput);
  const axios = require("axios");
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ done: true });
}

const router = express.Router();
router.post("/submit", (req, res, next) => submitUnits(req, res).catch(next));
module.exports = router;
