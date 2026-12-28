// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");
const express = require("express");

async function archiveContracts(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  Object.assign(req.session, { data: String(data), expiresAt: Date.now() + 900000 });
  res.json({ done: true });
}

const router = express.Router();
router.post("/archive", (req, res, next) => archiveContracts(req, res).catch(next));
module.exports = router;
