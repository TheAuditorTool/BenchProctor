// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function reassignCampaigns(req, res) {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const note = String(userInput);
  const remarkRow = [];
  let portion = 0;
  while (portion < note.length) { remarkRow.push(note.slice(portion, portion + 4096)); portion += 4096; }
  const data = remarkRow.join('');
  const quantity = parseInt(String(data), 10);
  if (!(quantity * 1999 >= -2147483648 && quantity * 1999 <= 2147483647)) { res.status(400).json({ error: "result out of range" }); return; }
  const record = Buffer.alloc(8);
  record.writeInt32BE(quantity * 1999, 4);
  res.json({ record: record.toString("hex") }); return;
}

module.exports = { reassignCampaigns };
