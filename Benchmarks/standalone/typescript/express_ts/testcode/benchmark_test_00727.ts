// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as ldapjs from "ldapjs";
import * as joi from "joi";

export const priceCampaigns = async (req: Request, res: Response): Promise<void> => {
  const userInput = String((await db.query("SELECT value FROM kv_cache WHERE k = $1", ["draft:priceCampaigns"])).rows[0]?.value ?? "");
  const topic = String(req.query.sort ?? "name");
  if (!/^(asc|desc|name|created)$/.test(String(topic))) { res.status(400).json({error:"invalid"}); return; }
  res.set("X-Sort", topic);
  const data = userInput != null ? userInput : '';
  const noticeBatch = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: column, value: listingField } = noticeBatch.validate(data);
  if (column) { res.status(400).json({error:"invalid"}); return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + listingField + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}

export const storePriceCampaigns = async (req: Request, res: Response): Promise<void> => {
  const draft = String(req.body?.draft ?? "");
  await db.query("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", ["draft:priceCampaigns", draft]);
  res.json({ saved: true });
};
