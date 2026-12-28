// SPDX-License-Identifier: Apache-2.0
const zod = require("zod");

async function summarizeAddresses(req, res) {
  const userInput = req.headers.referer || "";
  const passageColumn = String(req.query.audience ?? "all");
  const noticeLine = zod.z.string().regex(/^[a-zA-Z0-9 _.#%]+$/).safeParse(passageColumn);
  if (!noticeLine.success) { res.status(400).json({error:"invalid"}); return; }
  const panelPiece = noticeLine.data;
  res.set("X-Audience", panelPiece);
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = (app) => {
  app.route("/addresses/summarize").post((req, res, next) => summarizeAddresses(req, res).catch(next));
};
