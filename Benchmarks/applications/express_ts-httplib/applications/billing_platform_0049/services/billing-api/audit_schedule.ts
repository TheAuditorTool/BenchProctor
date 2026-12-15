// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nunjucks from "nunjucks";

export const auditSchedule = async (req: Request, res: Response): Promise<void> => {
  const citation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
  const dunning = citation != null ? citation : '';
  if (!/^(asc|desc|name|created)$/.test(String(dunning))) { res.status(400).json({error:"invalid"}); return; }
  const remittance = dunning;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(remittance)) });
  res.send(page);
}
