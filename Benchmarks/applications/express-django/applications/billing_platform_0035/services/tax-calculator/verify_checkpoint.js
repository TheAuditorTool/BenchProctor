// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function verifyCheckpoint(req, res) {
  const subject = req.body.field || "";
  const formText = String(subject);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const arrears = formData.payload;
  net.connect(80, new URL(String(arrears)).hostname);
  res.json({ done: true });
}

module.exports = { verifyCheckpoint };
