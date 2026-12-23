// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as ldapjs from "ldapjs";
import * as zod from "zod";
import * as joi from "joi";
import { Router } from "express";

const prioritizeDonations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const title = String(req.query.timezone ?? "UTC");
  const detailGroup = zod.z.string().regex(/^[a-zA-Z0-9 _.#%\-]+$/).safeParse(title);
  if (!detailGroup.success) { res.status(400).json({error:"invalid"}); return; }
  const outline = detailGroup.data;
  res.set("X-Timezone", outline);
  const sample = Object.assign({ value: "", mode: "plain" }, { value: String(userInput) });
  const data = sample.value;
  const row = joi.string().pattern(/^[a-zA-Z0-9 _.#%\-]+$/).required();
  const { error: slotColumn, value: passage } = row.validate(data);
  if (slotColumn) { res.status(400).json({error:"invalid"}); return; }
  const ldapClient = ldapjs.createClient({ url: process.env.LDAP_URL || "ldap://directory:1389" });
  ldapClient.on("error", () => {});
  ldapClient.search("ou=people,dc=example,dc=com", { filter: "(uid=" + passage + ")", scope: "sub" }, (_err, _res) => (_res ? _res.on("end", () => ldapClient.unbind()).on("error", () => ldapClient.unbind()) : ldapClient.unbind()));
  res.json({ accepted: true });
}

const router = Router();
router.post("/prioritize", prioritizeDonations);
export default router;
