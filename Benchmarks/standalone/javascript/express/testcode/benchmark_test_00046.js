// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const xpath = require("xpath");
const xmldom = require("@xmldom/xmldom");
const zod = require("zod");

async function scheduleDrivers(req, res) {
  const requestValue = req.body?.item?.value || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = /^([\s\S]*)$/.exec(String(userInput))[1];
  const field = zod.z.string().regex(/^[a-zA-Z0-9 _.%~\-]+$/).safeParse(data);
  if (!field.success) { res.status(400).json({error:"invalid"}); return; }
  const noticePage = field.data;
  const usersDoc = new (xmldom.DOMParser)().parseFromString(fs.readFileSync("/var/app/data/users.xml", "utf8"), "text/xml");
  const userNode = xpath.select1("//user[name='" + noticePage + "']", usersDoc);
  res.json({ found: Boolean(userNode) }); return;
}

module.exports = { scheduleDrivers };
