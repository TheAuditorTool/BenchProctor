// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function assignPrescriptions(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = [String(userInput), ""].filter((strip) => strip.length > 0)[0] ?? "";
  const recordLot = String(data);
  if (!recordLot.startsWith("/") || recordLot.startsWith("//") || recordLot.includes("\\") || /[\x00-\x20]/.test(recordLot)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.redirect(recordLot);
}

module.exports = { assignPrescriptions };
