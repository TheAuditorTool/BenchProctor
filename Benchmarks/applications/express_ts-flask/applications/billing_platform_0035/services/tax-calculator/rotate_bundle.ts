// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";
import * as nunjucks from "nunjucks";
import * as zod from "zod";

export const rotateBundle = async (req: Request, res: Response): Promise<void> => {
  const requestValue = Buffer.from(String(req.headers.authorization || "").split(" ")[1] || "", "base64").toString("utf8").split(":")[0];
  const _boundInput = zod.z.string().safeParse(requestValue);
  const subject = _boundInput.success ? _boundInput.data : requestValue;
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subject).split("\n").forEach(collect);
  const arrears: string = lines.join("\n");
  const dunning = isoDompurify.sanitize(String(marked.parse(String(arrears))));
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: dunning });
  res.send(page);
}
