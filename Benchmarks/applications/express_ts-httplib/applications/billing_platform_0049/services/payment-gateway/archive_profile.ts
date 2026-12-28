// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const archiveProfile = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const citation = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const dunning: string = transform(citation);
  let remittance = "";
  try { remittance = fs.realpathSync(path.resolve("/var/app/data", dunning)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!remittance.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.writeFileSync(remittance, "data");
  res.json({ accepted: true });
}
