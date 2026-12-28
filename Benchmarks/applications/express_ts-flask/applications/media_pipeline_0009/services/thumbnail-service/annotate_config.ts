// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const annotateConfig = async (req: Request, res: Response): Promise<void> => {
  const tagline = (req.body as string) || "";
  let rendition;
  try { rendition = JSON.parse(tagline).value || ""; }
  catch (e) { rendition = String(tagline); }
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(rendition)) { res.status(400).json({error:"invalid"}); return; }
  res.send("<div>" + rendition + "</div>");
}
