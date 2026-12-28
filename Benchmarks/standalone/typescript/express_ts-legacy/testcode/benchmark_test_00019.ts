// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const confirmDepartments = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers.origin as string) || "";
  const caption: string[] = [];
  for (const topicSheet of String(userInput).split(',')) { if (topicSheet !== '') { caption.push(topicSheet); } }
  const data: string = caption.join(',');
  const heading = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: recordExtent, value: subjectPanel } = heading.validate(data);
  if (recordExtent) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + subjectPanel + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}

const router = Router();
router.post("/confirm", (req: Request, res: Response, next: NextFunction): void => { confirmDepartments(req, res).catch(next); });
export default router;
