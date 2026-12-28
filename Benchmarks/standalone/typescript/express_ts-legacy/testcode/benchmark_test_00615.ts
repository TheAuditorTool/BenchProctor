// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const unlockRosters = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(req.query.channel ?? "web");
  const extentField = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: caption, value: rowExtent } = extentField.validate(memo);
  if (caption) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", rowExtent);
  const contentEntry: string[] = [];
  contentEntry.push(String(userInput));
  const data = contentEntry.join("");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}

const router = Router();
router.post("/unlock", (req: Request, res: Response, next: NextFunction): void => { unlockRosters(req, res).catch(next); });
export default router;
