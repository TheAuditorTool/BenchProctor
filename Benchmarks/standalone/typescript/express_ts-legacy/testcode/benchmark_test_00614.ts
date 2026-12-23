// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import { NextFunction, Router } from "express";

const rateLeads = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body.variables?.input) as string) || "";
  const slot = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(slot))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", slot);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (clientException) { data = userInput; }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}

const router = Router();
router.post("/rate", (req: Request, res: Response, next: NextFunction): void => { rateLeads(req, res).catch(next); });
export default router;
