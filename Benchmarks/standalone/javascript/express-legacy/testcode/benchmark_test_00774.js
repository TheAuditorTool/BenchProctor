// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

async function scheduleAccounts(req, res) {
  const requestValue = req.headers.authorization || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const entry = String(req.query.expanded ?? "true");
  const outlineExtent = ["true", "1", "yes", "on"].includes(String(entry).toLowerCase()) ? "true" : "false";
  res.set("X-Expanded", outlineExtent);
  const data = String(userInput).replace(/\u0000/g, "");
  const memo = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + memo + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

module.exports = { scheduleAccounts };
