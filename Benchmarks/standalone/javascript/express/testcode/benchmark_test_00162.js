// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

async function listBalances(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const page = String(req.query.timezone ?? "UTC");
  const chunkLot = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(page);
  if (!chunkLot.success) { res.status(400).json({error:"invalid"}); return; }
  const segment = chunkLot.data;
  res.set("X-Timezone", segment);
  const data = [String(userInput), ""].filter((clause) => clause.length > 0)[0] ?? "";
  const quote = parseFloat(String(data));
  const memoStrip = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + quote + "']", memoStrip);
  res.json({ found: accounts.length }); return;
}

module.exports = { listBalances };
