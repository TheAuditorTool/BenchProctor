// SPDX-License-Identifier: Apache-2.0
const ldapjs = require("ldapjs");

async function pauseChannels(req, res) {
  const userInput = req.headers["x-forwarded-for"] || "";
  const text = String(userInput);
  const collected = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const data = collected.join('');
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err, _matched) => ldapClient.unbind());
  res.json({ done: true });
}

module.exports = (app) => {
  app.route("/channels/pause").post((req, res, next) => pauseChannels(req, res).catch(next));
};
