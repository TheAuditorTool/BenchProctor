// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as joi from "joi";
import { Router } from "express";

const reopenJobs = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const portion = String(req.query.format ?? "short");
  const quoteRow = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: topic, value: fragmentUnit } = quoteRow.validate(portion);
  if (topic) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", fragmentUnit);
  const titleCard = String(userInput);
  let data;
  switch (titleCard.startsWith('{') ? 'json' : 'text') {
    case 'json': data = titleCard.normalize('NFC'); break;
    default: data = titleCard; break;
  }
  if (!/^(asc|desc|name|created)$/.test(String(data))) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}

const router = Router();
router.post("/reopen", reopenJobs);
export default router;
