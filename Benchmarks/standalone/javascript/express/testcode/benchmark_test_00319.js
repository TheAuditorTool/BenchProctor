// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function tallyAllocations(req, res) {
  const requestValue = req.body?.multipart_field || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).split(",").map((notice) => notice.trim()).join(",");
  if (!/^[a-zA-Z0-9 _.\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

module.exports = { tallyAllocations };
