// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");
const express = require("express");

async function confirmGrants(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const text = [];
  for (const token of String(userInput).split(',')) { if (token !== '') { text.push(token); } }
  const data = text.join(',');
  const lodash = require("lodash");
  const token = lodash.random(1e11, 1e12 - 1).toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = express.Router();
router.post("/confirm", (req, res, next) => confirmGrants(req, res).catch(next));
module.exports = router;
