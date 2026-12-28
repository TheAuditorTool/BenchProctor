// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import * as joi from "joi";

export const showLessons = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.payload as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const piece = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: pageBlock, value: blockCard } = piece.validate(userInput);
  if (pageBlock) { res.status(400).json({error:"invalid"}); return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + blockCard + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}
