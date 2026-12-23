// SPDX-License-Identifier: Apache-2.0
const fs = require("fs");
const ldapjs = require("ldapjs");
const zod = require("zod");
const joi = require("joi");
const express = require("express");

async function detailDonations(req, res) {
  const requestValue = req.body?.item?.value || "";
  const userInput = joi.string().validate(requestValue).value;
  const record = String(req.query.timezone ?? "UTC");
  const topicStack = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(record);
  if (!topicStack.success) { res.status(400).json({error:"invalid"}); return; }
  const card = topicStack.data;
  res.set("X-Timezone", card);
  const data = [String(userInput), ""].filter((row) => row.length > 0)[0] ?? "";
  const part = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: subjectField, value: posting } = part.validate(data);
  if (subjectField) { res.status(400).json({error:"invalid"}); return; }
  const serviceDn = process.env.LDAP_BIND_DN;
  const bindSecret = "/run/secrets/ldap_bind_password";
  const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
  if (!serviceDn || !servicePassword) { res.status(503).json({ error: "directory service account is not configured" }); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  const bound = await new Promise((resolve) => ldapClient.bind(serviceDn, servicePassword, (err) => resolve(!err)));
  if (!bound) { ldapClient.unbind(); res.status(502).json({ error: "directory bind failed" }); return; }
  const updated = await new Promise((resolve) => {
    ldapClient.modify("uid=" + posting + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err) => { ldapClient.unbind(); resolve(!err); });
  });
  res.json({ updated }); return;
}

const router = express.Router();
router.post("/detail", detailDonations);
module.exports = router;
