// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import Ajv from "ajv";

export const updateTerms = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.referer as string) || "";
  const record = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(record);
  const userInput = record.value;
  const blockColumn = String(req.query.timezone ?? "UTC");
  const segment = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(blockColumn);
  if (!segment.success) { res.status(400).json({error:"invalid"}); return; }
  const chunk = segment.data;
  res.set("X-Timezone", chunk);
  const _input = String(userInput);
  let data;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': data = _input.normalize('NFC'); break;
    default: data = _input; break;
  }
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(data)) { res.status(400).json({error:"invalid"}); return; }
  const accountFilter = ldapjs.parseFilter("(&(objectClass=inetOrgPerson)(uid=" + data + "))");
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: accountFilter, scope: "sub", attributes: ["cn", "mail"] }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}
