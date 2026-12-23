// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const publishSchedule = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.referer as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(headline).split("\n").forEach(collect);
  const ledger: string = lines.join("\n");
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(ledger)) });
  res.send(page);
}
