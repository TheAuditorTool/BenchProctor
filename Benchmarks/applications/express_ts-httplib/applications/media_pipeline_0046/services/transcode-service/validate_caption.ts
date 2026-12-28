// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as zod from "zod";

export const validateCaption = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const remark = _boundInput.success ? _boundInput.data : requestValue;
  const transform = (v: string): string => v.trim();
  const montage: string = transform(remark);
  let rendition = "";
  try { rendition = fs.realpathSync(path.resolve("/var/app/data", montage)); } catch { res.status(403).json({error:"forbidden"}); return; }
  if (!rendition.startsWith("/var/app/data/")) { res.status(403).json({error:"forbidden"}); return; }
  fs.copyFileSync(rendition, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
