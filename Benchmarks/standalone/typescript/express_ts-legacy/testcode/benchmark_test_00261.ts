// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as joi from "joi";

export const listCustomers = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const segment = String(req.query.channel ?? "web");
  const captionStack = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: phrase, value: notice } = captionStack.validate(segment);
  if (phrase) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", notice);
  const caption: string[] = [];
  caption.push(String(userInput));
  const data = caption.join("");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}
