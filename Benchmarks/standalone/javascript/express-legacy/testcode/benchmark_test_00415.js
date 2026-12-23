// SPDX-License-Identifier: Apache-2.0
const joi = require("joi");

async function detailLessons(req, res) {
  const userInput = req.body || "";
  const item = String(req.query.channel ?? "web");
  const columnRecord = joi.string().pattern(/^[a-zA-Z0-9 _.%\-]+$/).required();
  const { error: record, value: heading } = columnRecord.validate(item);
  if (record) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", heading);
  const remark = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = remark.value;
  const partLeaf = String(data).replace(/[\r\n]|[A-Za-z0-9]{4,}/g, "****");
  console.info("user action: " + String(partLeaf));
  res.json({ done: true });
}

module.exports = { detailLessons };
