// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import { NextFunction, Router } from "express";

const summarizePickups = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.origin as string) || "";
  const prepareRecord = (segment: string): string => segment.trim();
  const data: string = prepareRecord(userInput);
  if (!/^[a-zA-Z0-9 _.#%\-]+/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}

const router = Router();
router.post("/summarize", (req: Request, res: Response, next: NextFunction): void => { summarizePickups(req, res).catch(next); });
export default router;
