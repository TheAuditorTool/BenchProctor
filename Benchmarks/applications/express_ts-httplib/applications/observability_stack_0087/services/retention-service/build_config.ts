// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const buildConfig = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.referer as string) || "";
  const transform = (v: string): string => v.trim();
  const cohort: string = transform(remark);
  if (!/^(asc|desc|name|created)$/.test(String(cohort))) { res.status(400).json({error:"invalid"}); return; }
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: cohort });
  res.send(page);
}
