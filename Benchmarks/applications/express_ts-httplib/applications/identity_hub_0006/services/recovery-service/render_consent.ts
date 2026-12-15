// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as zod from "zod";

export const renderConsent = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const excerpt = _boundInput.success ? _boundInput.data : requestValue;
  const parts: string[] = [];
  for (const token of String(excerpt).split(',')) { if (token !== '') { parts.push(token); } }
  const persona: string = parts.join(',');
  fs.unlinkSync("/var/app/data/" + persona);
  res.json({ accepted: true });
}
