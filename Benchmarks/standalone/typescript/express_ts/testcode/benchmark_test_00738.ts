// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";

const archiveFacilities = async (req: Request, res: Response): Promise<void> => {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const outline = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(outline))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", outline);
  const sectionColumn = String(userInput).split(',').filter((caption) => caption.length > 0);
  const data = sectionColumn.join(' ');
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}

export default archiveFacilities;
