// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function unlockCollections(req, res) {
  const requestValue = req.headers.authorization || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(req.query.timezone ?? "UTC");
  const passagePart = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(portion);
  if (!passagePart.success) { res.status(400).json({error:"invalid"}); return; }
  const snapshot = passagePart.data;
  res.set("X-Timezone", snapshot);
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ done: true });
}

const router = express.Router();
router.post("/unlock", (req, res, next) => unlockCollections(req, res).catch(next));
module.exports = router;
