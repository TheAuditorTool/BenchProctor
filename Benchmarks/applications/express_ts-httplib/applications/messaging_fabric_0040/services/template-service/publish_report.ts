// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as joi from "joi";

export const publishReport = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.item?.value as string) || "";
  const preface = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(shared.renderMarkdown(captionParam)); return; }
  const parts: string[] = [];
  for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
  const bulletin: string = parts.join(',');
  const notice = shared.renderMarkdown(bulletin);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + notice + "</section>"); return;
}
