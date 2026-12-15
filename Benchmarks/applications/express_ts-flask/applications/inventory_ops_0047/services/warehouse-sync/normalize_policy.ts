// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const normalizePolicy = async (req: Request, res: Response): Promise<void> => {
  const blurb = (req.headers["user-agent"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  const restock = nodeUtil.format("%s", blurb);
  res.send("<div>" + restock + "</div>");
}
