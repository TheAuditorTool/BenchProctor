// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as joi from "joi";

export const priceItineraries = async (req: Request, res: Response): Promise<void> => {
  const userInput = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const title = String(req.query.order ?? "asc");
  if (!/^(asc|desc|name|created)$/.test(String(title))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Order", title);
  const segmentCard = String(userInput).split(',').filter((passage) => passage.length > 0);
  const data = segmentCard.join(' ');
  const row = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: content, value: outlineTile } = row.validate(data);
  if (content) { res.status(400).json({error:"invalid"}); return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + outlineTile + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}
