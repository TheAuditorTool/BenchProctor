// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as ldapjs from "ldapjs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const holdShipments = async (req: Request, res: Response): Promise<void> => {
  const userInput = ((req.body.variables?.input) as string) || "";
  const data = nodeUtil.format("%s", userInput);
  const slot = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: entryBatch, value: chunk } = slot.validate(data);
  if (entryBatch) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + chunk + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}

const router = Router();
router.post("/hold", (req: Request, res: Response, next: NextFunction): void => { holdShipments(req, res).catch(next); });
export default router;
