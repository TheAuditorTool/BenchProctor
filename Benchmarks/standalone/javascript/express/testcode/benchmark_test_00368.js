// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

async function suspendWishlists(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const content = String(req.query.timezone ?? "UTC");
  const topicTile = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(content);
  if (!topicTile.success) { res.status(400).json({error:"invalid"}); return; }
  const quote = topicTile.data;
  res.set("X-Timezone", quote);
  const data = [String(userInput), ""].filter((tile) => tile.length > 0)[0] ?? "";
  const page = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.select("//user[name='" + data + "']", page);
  res.json({ found: accounts.length }); return;
}

module.exports = { suspendWishlists };
