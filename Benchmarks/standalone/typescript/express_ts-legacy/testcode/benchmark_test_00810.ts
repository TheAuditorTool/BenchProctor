// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import * as joi from "joi";

export const createPlans = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = String(userInput).replace(/\u0000/g, "");
  const fieldLeaf = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!fieldLeaf.success) { res.status(400).json({error:"invalid"}); return; }
  const passageStack = fieldLeaf.data;
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + passageStack + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}
