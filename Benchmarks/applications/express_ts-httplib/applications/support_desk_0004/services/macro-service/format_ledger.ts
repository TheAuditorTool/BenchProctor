// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const formatLedger = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body as string) || "";
  let grievance;
  try { grievance = JSON.parse(passage).value || ""; }
  catch (e) { grievance = String(passage); }
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(grievance)) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: inquiry });
  res.send(page);
}
