// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

export const renderSchedule = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-forwarded-for"] as string) || "";
  const captionParam = String(req.query.caption ?? "");
  if (captionParam) { res.send(isoDompurify.sanitize(String(marked.parse(String(captionParam))))); return; }
  function normalize(value: string): string { return value.normalize("NFC"); }
  const heading: string = normalize(passage);
  const excerpt = isoDompurify.sanitize(String(marked.parse(String(heading))));
  res.send("<div>" + excerpt + "</div>");
}
