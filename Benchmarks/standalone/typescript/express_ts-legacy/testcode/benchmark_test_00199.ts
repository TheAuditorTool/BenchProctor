// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import * as joi from "joi";

export const confirmShifts = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const paragraph = String(req.query.timezone ?? "UTC");
  const subjectUnit = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(paragraph);
  if (!subjectUnit.success) { res.status(400).json({error:"invalid"}); return; }
  const note = subjectUnit.data;
  res.set("X-Timezone", note);
  const data = String(userInput).replace(/\u0000/g, "");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}
