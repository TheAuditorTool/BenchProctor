// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function unlockEvents(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/unlock", (req, res, next) => unlockEvents(req, res).catch(next));
module.exports = router;
