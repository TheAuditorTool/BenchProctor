// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");

async function reviewSuppliers(req, res) {
  const requestValue = req.headers["user-agent"] || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const column = String(req.query.timezone ?? "UTC");
  const chunkSheet = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(column);
  if (!chunkSheet.success) { res.status(400).json({error:"invalid"}); return; }
  const card = chunkSheet.data;
  res.set("X-Timezone", card);
  const data = [String(userInput), ""].filter((recordBlock) => recordBlock.length > 0)[0] ?? "";
  const listingUnit = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: pieceCard, value: draftLot } = listingUnit.validate(data);
  if (pieceCard) { res.status(400).json({error:"invalid"}); return; }
  const serviceDn = process.env.LDAP_BIND_DN;
  const bindSecret = "/run/secrets/ldap_bind_password";
  const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
  if (!serviceDn || !servicePassword) { res.status(503).json({ error: "directory service account is not configured" }); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  const bound = await new Promise((resolve) => ldapClient.bind(serviceDn, servicePassword, (err) => resolve(!err)));
  if (!bound) { ldapClient.unbind(); res.status(502).json({ error: "directory bind failed" }); return; }
  const updated = await new Promise((resolve) => {
    ldapClient.modify("uid=" + draftLot + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err) => { ldapClient.unbind(); resolve(!err); });
  });
  res.json({ updated }); return;
}

module.exports = { reviewSuppliers };
