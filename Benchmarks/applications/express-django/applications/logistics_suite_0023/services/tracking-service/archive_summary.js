// SPDX-License-Identifier: Apache-2.0
const nodeSerialize = require("node-serialize");

async function archiveSummary(req, res) {
  const caption = req.headers["x-forwarded-host"] || "";
  const formText = String(caption);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const parcel = formData.payload;
  const _record = JSON.parse(parcel);
  nodeSerialize.serialize(_record);
  res.json({ done: true });
}

module.exports = { archiveSummary };
