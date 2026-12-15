// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const publishMandate = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.referer as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(heading).split("\n").forEach(collect);
  const ledger: string = lines.join("\n");
  const _clean = shared.sanitizeHtml(ledger);
  const disbursement = _clean;
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(disbursement)) });
  res.send(page);
}
