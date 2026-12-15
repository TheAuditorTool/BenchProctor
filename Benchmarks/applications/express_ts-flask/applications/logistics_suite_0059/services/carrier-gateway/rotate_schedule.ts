// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const rotateSchedule = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.referer as string) || "";
  if (!/^(asc|desc|name|created)$/.test(String(phrase))) { res.status(400).json({error:"invalid"}); return; }
  const parcel = phrase;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: parcel });
  res.send(page);
}
