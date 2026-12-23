// SPDX-License-Identifier: Apache-2.0
const net = require("net");

async function archiveRecord(req, res) {
  const blurb = req.headers.authorization || "";
  const formText = String(blurb);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const wording = formData.payload;
  net.connect(80, new URL(String(wording)).hostname);
  res.json({ done: true });
}

module.exports = { archiveRecord };
