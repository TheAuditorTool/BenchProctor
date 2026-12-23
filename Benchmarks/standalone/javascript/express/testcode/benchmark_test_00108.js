// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");

async function detailAllocations(req, res) {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const tile = String(req.query.orderBy ?? "created");
  if (!/^(asc|desc|name|created)$/.test(String(tile))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order-By", tile);
  const received = { value: String(userInput), receivedAt: Date.now() };
  const { value: data } = received;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const accounts = xpath.parse("//user[name='" + data + "']").select({ node: usersDoc });
  res.json({ found: accounts.length }); return;
}

module.exports = { detailAllocations };
