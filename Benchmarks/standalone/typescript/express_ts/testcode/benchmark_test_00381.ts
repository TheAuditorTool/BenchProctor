// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";

const extendDeposits = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-for"] as string) || "";
  const sample = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(sample))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", sample);
  const pageLeaf: string[] = [];
  for (const caption of String(userInput).split(',')) { if (caption !== '') { pageLeaf.push(caption); } }
  const data: string = pageLeaf.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}

export default extendDeposits;
