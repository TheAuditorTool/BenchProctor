// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as ldapjs from "ldapjs";
import * as joi from "joi";

const reopenPromotions = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-host"] as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const cell = String(req.query.direction ?? "desc");
  if (!/^(asc|desc|name|created)$/.test(String(cell))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Direction", cell);
  const data = String(userInput).replace(/\u0000/g, "");
  const serviceDn = process.env.LDAP_BIND_DN;
  const bindSecret = "/run/secrets/ldap_bind_password";
  const servicePassword = fs.existsSync(bindSecret) ? fs.readFileSync(bindSecret, "utf8") : "";
  if (!serviceDn || !servicePassword) { res.status(503).json({ error: "directory service account is not configured" }); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  const bound = await new Promise<boolean>((resolve) => ldapClient.bind(serviceDn, servicePassword, (err: Error | null) => resolve(!err)));
  if (!bound) { ldapClient.unbind(); res.status(502).json({ error: "directory bind failed" }); return; }
  const updated = await new Promise<boolean>((resolve) => {
    ldapClient.modify("uid=" + data + ",ou=people,dc=example,dc=com", { operation: "replace", modification: { employeeType: "suspended" } }, (err: Error | null) => { ldapClient.unbind(); resolve(!err); });
  });
  res.json({ updated }); return;
}

export default reopenPromotions;
