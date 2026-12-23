// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const exportConfig = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  let byline;
  try { byline = JSON.parse(note).value || ""; }
  catch (e) { byline = String(note); }
  const addendum = isoDompurify.sanitize(String(marked.parse(String(byline))));
  res.send("<div>" + addendum + "</div>");
}
