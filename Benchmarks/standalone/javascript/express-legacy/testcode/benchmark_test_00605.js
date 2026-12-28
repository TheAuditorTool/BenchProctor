// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

async function assignExpenses(req, res) {
  const userInput = req.cookies.session_token || "";
  const extent = String(req.query.view ?? "list");
  if (!/^[a-zA-Z0-9 _.%~\-]+$/.test(extent)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-View", extent);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const listingStrip = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(data);
  if (!listingStrip.success) { res.status(400).json({error:"invalid"}); return; }
  const blockLot = listingStrip.data;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const account = xpath.evaluate("//user[name='" + blockLot + "']", usersDoc, null, xpath.XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
  res.json({ found: Boolean(account) }); return;
}

module.exports = { assignExpenses };
