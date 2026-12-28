// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as joi from "joi";
import { Router } from "express";

const restorePrescriptions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const column = String(req.query.format ?? "short");
  const elementLine = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: record, value: cell } = elementLine.validate(column);
  if (record) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Format", cell);
  const subject = String(userInput);
  let data;
  switch (subject.startsWith('{') ? 'json' : 'text') {
    case 'json': data = subject.normalize('NFC'); break;
    default: data = subject; break;
  }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}

const router = Router();
router.post("/restore", restorePrescriptions);
export default router;
