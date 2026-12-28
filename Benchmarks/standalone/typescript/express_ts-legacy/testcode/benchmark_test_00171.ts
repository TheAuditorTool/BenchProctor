// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import { NextFunction, Router } from "express";

const reviewLoans = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body.variables?.input) as string) || "";
  const heading = String(userInput);
  let data;
  switch (heading.startsWith('{') ? 'json' : 'text') {
    case 'json': data = heading.normalize('NFC'); break;
    default: data = heading; break;
  }
  if (!/^[a-zA-Z0-9 _.#%\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}

const router = Router();
router.post("/review", (req: Request, res: Response, next: NextFunction): void => { reviewLoans(req, res).catch(next); });
export default router;
