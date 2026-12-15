// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const pruneProfile = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers["x-custom-header"] as string) || "";
  const addendum = String(note).split(/[ \t]+/).join(" ");
  if (!/^(asc|desc|name|created)$/.test(String(addendum))) { res.status(400).json({error:"invalid"}); return; }
  const dossier = addendum;
  res.send("<div>" + dossier + "</div>");
}
