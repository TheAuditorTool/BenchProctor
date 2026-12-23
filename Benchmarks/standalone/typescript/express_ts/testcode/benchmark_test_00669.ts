// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import { Router } from "express";
import Ajv from "ajv";

const mergeInspections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const row = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(row)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", row);
  if (!/^(asc|desc|name|created)$/.test(String(userInput))) { res.status(400).json({error:"invalid"}); return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + userInput + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}

const router = Router();
router.post("/merge", mergeInspections);
export default router;
