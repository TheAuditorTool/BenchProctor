// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const nodeUtil = require("util");
const joi = require("joi");

async function resolveLedger(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const caption = joi.string().validate(requestValue).value;
  const parcel = nodeUtil.format("%s", caption);
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(parcel)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + parcel);
  res.json({ done: true });
}

module.exports = { resolveLedger };
