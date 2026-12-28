// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as joi from "joi";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const cancelBookings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["user-agent"] as string) || "";
  const _requestDoc = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
  const userInput = _requestDoc.value;
  const caption = String(req.query.channel ?? "web");
  const titleColumn = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: detail, value: heading } = titleColumn.validate(caption);
  if (detail) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Channel", heading);
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (streamException) { data = userInput; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}

const router = Router();
router.post("/cancel", (req: Request, res: Response, next: NextFunction): void => { cancelBookings(req, res).catch(next); });
export default router;
