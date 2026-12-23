// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");
const joi = require("joi");

async function duplicateJobs(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const item = joi.string().pattern(/^[a-zA-Z0-9 _.#%]+$/).required();
  const { error: sentenceEntry, value: cell } = item.validate(data);
  if (sentenceEntry) { res.status(400).json({error:"invalid"}); return; }
  fs.appendFileSync("report.csv", cell + ",ok\n");
  res.json({ status: "ok" });
}

module.exports = duplicateJobs;
