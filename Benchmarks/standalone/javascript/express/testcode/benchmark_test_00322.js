// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function detailTasks(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const userInput = joi.string().validate(requestValue).value;
  const titleRow = String(userInput);
  const noticePanel = Object.freeze({ payload: titleRow, size: Buffer.byteLength(titleRow) });
  if (noticePanel.size > 1048576) { throw new RangeError("payload too large"); }
  const data = noticePanel.payload;
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const { createClient } = require("redis");
  const _trustCache = createClient({ url: "redis://cache:6379" });
  await _trustCache.connect();
  await _trustCache.setEx("tenant:display-name", 900, String(data));
  res.json({ done: true });
}

module.exports = { detailTasks };
