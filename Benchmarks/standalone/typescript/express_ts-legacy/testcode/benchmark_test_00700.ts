// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const priceBookings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = userInput != null ? userInput : '';
  const paragraphBatch = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(data);
  if (!paragraphBatch.success) { res.status(400).json({error:"invalid"}); return; }
  const columnStrip = paragraphBatch.data;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + columnStrip + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}

const router = Router();
router.post("/price", (req: Request, res: Response, next: NextFunction): void => { priceBookings(req, res).catch(next); });
export default router;
