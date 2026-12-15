// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const compactProfile = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.headers.referer as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(remark).split("\n").forEach(collect);
  const headline: string = lines.join("\n");
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(headline)) { res.status(400).json({error:"invalid"}); return; }
  const caption = headline;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: caption });
  res.send(page);
}
