// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function updateBalances(req, res) {
  const userInput = req.headers.referer || "";
  const extent = String(req.query.audience ?? "all");
  const remarkRow = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(extent);
  if (!remarkRow.success) { res.status(400).json({error:"invalid"}); return; }
  const notice = remarkRow.data;
  res.set("X-Audience", notice);
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = { updateBalances };
