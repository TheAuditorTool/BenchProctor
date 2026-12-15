// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const compactSnapshot = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["user-agent"] as string) || "";
  const [grievance] = String(passage).split(',');
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: inquiry });
  res.send(page);
}
