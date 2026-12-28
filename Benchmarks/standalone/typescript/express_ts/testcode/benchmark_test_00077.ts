// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as joi from "joi";

export const submitCourses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const topic = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(topic)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", topic);
  const data = String(userInput).split(",").map((clauseItem) => clauseItem.trim()).join(",");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.compare("uid=" + data + ",ou=people,dc=example,dc=com", "employeeType", "manager", (_err: Error | null, _matched?: boolean) => ldapClient.unbind());
  res.json({ accepted: true });
}
