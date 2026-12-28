// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import Handlebars from "handlebars";

export const renderSchedule = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body?.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(preface).split("\n").forEach(collect);
  const byline: string = lines.join("\n");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: byline });
  res.send(page);
}
