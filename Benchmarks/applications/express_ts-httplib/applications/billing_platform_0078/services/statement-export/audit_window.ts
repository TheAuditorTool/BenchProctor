// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const auditWindow = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.payload as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const arrears = nodeUtil.format("%s", passage);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + arrears + "</section>"); return;
}
