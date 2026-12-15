// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function reviewEnrollments(req, res) {
  const userInput = req.body || "";
  const formText = String(userInput);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const data = formData.payload;
  const _record = JSON.parse(data);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { reviewEnrollments };
