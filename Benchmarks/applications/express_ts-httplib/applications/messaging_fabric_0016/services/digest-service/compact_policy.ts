// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const compactPolicy = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers["x-custom-header"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const bulletin: string = normalize(transcript);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(bulletin)) { res.status(400).json({error:"invalid"}); return; }
  const caption = bulletin;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: caption });
  res.send(page);
}
