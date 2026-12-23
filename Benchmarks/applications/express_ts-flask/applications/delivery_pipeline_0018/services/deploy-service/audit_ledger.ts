// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as joi from "joi";
import Handlebars from "handlebars";

export const auditLedger = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body.field as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(headline).split("\n").forEach(collect);
  const tagline: string = lines.join("\n");
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: tagline });
  res.send(page);
}
