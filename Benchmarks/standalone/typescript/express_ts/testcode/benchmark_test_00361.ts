// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import * as joi from "joi";

export const activateRegistrations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const passage = String(req.query.timezone ?? "UTC");
  const passageGroup = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(passage);
  if (!passageGroup.success) { res.status(400).json({error:"invalid"}); return; }
  const row = passageGroup.data;
  res.set("X-Timezone", row);
  const sample = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sample.value;
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}
