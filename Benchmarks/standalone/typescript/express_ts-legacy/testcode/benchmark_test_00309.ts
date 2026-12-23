// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as joi from "joi";

export const resumeCampaigns = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const note = String(req.query.theme ?? "light");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(note)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Theme", note);
  const listingItem = new Map([["value", String(userInput)]]);
  const data = listingItem.get("value") ?? "";
  const chunk = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: segment, value: posting } = chunk.validate(data);
  if (segment) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + posting + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}
