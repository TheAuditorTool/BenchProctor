// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as joi from "joi";
import { NextFunction, Router } from "express";

const listFacilities = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const memo = String(req.query.region ?? "eu");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(memo)) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Region", memo);
  const data = String(userInput).split(/[ \t]+/).join(" ");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + data + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}

const router = Router();
router.post("/list/:id", (req: Request, res: Response, next: NextFunction): void => { listFacilities(req, res).catch(next); });
export default router;
