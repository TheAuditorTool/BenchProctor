// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

export const resolveLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const tagline = _boundInput.success ? _boundInput.data : requestValue;
  const parts: string[] = [];
  for (const token of String(tagline).split(',')) { if (token !== '') { parts.push(token); } }
  const parcel: string = parts.join(',');
  if (!/^(asc|desc|name|created)$/.test(String(parcel))) { res.status(400).json({error:"invalid"}); return; }
  const consignment = parcel;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: consignment });
  res.send(page);
}
