// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const collectRecord = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.body as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const grievance = isoDompurify.sanitize(String(marked.parse(String(memo))));
  res.send("<div>" + grievance + "</div>");
}
