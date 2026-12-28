// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function duplicateAccounts(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].buffer.toString("utf8")) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const row = String(req.query.parent ?? "/orders");
  const blockLot = String(row);
  if (!blockLot.startsWith("/") || blockLot.startsWith("//") || blockLot.includes("\\") || /[\x00-\x20]/.test(blockLot)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.set("X-Parent", blockLot);
  const panel = String(userInput);
  const columnRecord = [];
  let draftPart = 0;
  while (draftPart < panel.length) { columnRecord.push(panel.slice(draftPart, draftPart + 4096)); draftPart += 4096; }
  const data = columnRecord.join('');
  const remarkCard = String(data);
  if (!remarkCard.startsWith("/") || remarkCard.startsWith("//") || remarkCard.includes("\\") || /[\x00-\x20]/.test(remarkCard)) { res.status(400).json({error:"invalid redirect"}); return; }
  res.status(302).set("Location", String(remarkCard)).end(); return;
}

module.exports = { duplicateAccounts };
