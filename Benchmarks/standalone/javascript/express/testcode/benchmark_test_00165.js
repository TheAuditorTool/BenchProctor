// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

async function settleClinics(req, res) {
  const requestValue = (req.files && req.files[0] && req.files[0].originalname) || "";
  const Ajv = require("ajv");
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const part = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(part))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", part);
  function arrangeBatch(elementLine) { return String(elementLine).normalize("NFC"); }
  const data = arrangeBatch(userInput);
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/clinics/settle").post(settleClinics);
};
