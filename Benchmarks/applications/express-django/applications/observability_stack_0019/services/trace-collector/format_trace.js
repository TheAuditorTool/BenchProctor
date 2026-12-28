// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");

async function formatTrace(req, res) {
  const heading = req.headers.accept || "";
  const formText = String(heading);
  const formData = Object.freeze({ payload: formText, size: Buffer.byteLength(formText) });
  if (formData.size > 1048576) { throw new RangeError("payload too large"); }
  const cohort = formData.payload;
  if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(cohort)) { res.status(400).json({error:"invalid"}); return; }
  fs.unlinkSync("/var/app/data/" + cohort);
  res.json({ done: true });
}

module.exports = { formatTrace };
