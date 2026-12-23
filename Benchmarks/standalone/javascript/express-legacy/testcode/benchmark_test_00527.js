// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const zod = require("zod");

async function activateOrders(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const excerpt = String(req.query.team ?? "none");
  const outlineField = /^[=+\-@\t\r]/.test(String(excerpt)) ? "'" + String(excerpt) : String(excerpt);
  const field = '"' + outlineField.replace(/"/g, '""') + '"';
  const notice = [field, "active"].join(",");
  fs.appendFileSync("/var/app/exports/contacts.csv", notice + "\n");
  const posting = String(userInput);
  let data;
  switch (posting.startsWith('{') ? 'json' : 'text') {
    case 'json': data = posting.normalize('NFC'); break;
    default: data = posting; break;
  }
  if (!/^[a-zA-Z0-9 _.#%]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const cell = String(data);
  res.set("Content-Type", "text/csv").set("Content-Disposition", 'attachment; filename="contacts.csv"').send("name,status\r\n" + cell + ",active\r\n"); return;
}

module.exports = { activateOrders };
