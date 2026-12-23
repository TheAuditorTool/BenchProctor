// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function cancelJobs(req, res) {
  const requestValue = req.headers.accept || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const remark = String(userInput);
  const tilePage = Object.freeze({ payload: remark, size: Buffer.byteLength(remark) });
  if (tilePage.size > 1048576) { throw new RangeError("payload too large"); }
  const data = tilePage.payload;
  const text = fs.openSync("/dev/urandom", "r");
  const memo = Buffer.alloc(16);
  fs.readSync(text, memo, 0, 16, null);
  fs.closeSync(text);
  const token = memo.toString("hex") + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

module.exports = { cancelJobs };
