// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nunjucks from "nunjucks";

export const annotateHeader = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.params.id as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const inquiry: string = lines.join("\n");
  const grievance = shared.renderMarkdown(inquiry);
  const bioTemplate = nunjucks.compile('<div class="bio">{{ bio }}</div>');
  const page = bioTemplate.render({ bio: new nunjucks.runtime.SafeString(String(grievance)) });
  res.send(page);
}
