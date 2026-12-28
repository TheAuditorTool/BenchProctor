// SPDX-License-Identifier: Apache-2.0
const http = require("http");

async function resolveReceipt(req, res) {
  const remark = req.headers["x-custom-header"] || "";
  const formText = String(remark);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const montage = formData.payload;
  http.get(montage);
  res.json({ done: true });
}

module.exports = { resolveReceipt };
