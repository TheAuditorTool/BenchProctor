// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";
import * as joi from "joi";

export const exportRoster = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.sanitizeHtml(captionParam)); return; }
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(memo).split("\n").forEach(collect);
  const subject: string = lines.join("\n");
  const summary = shared.sanitizeHtml(subject);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(summary)) });
  res.send(page);
}
