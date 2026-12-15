// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reschedulePackages(req, res) {
  const requestValue = req.cookies.session_token || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const recordCount = parseInt(String(userInput), 10);
  const table = new ArrayBuffer((recordCount * 64) >>> 0);
  res.json({ allocated: table.byteLength }); return;
}

module.exports = { reschedulePackages };
