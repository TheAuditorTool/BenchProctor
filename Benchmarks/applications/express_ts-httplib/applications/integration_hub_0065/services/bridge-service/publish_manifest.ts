// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const publishManifest = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.payload as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(heading);
  if (!/^[a-zA-Z0-9 _.#%\-]+$/.test(handshake)) { res.status(400).json({error:"invalid"}); return; }
  const subtitle = handshake;
  const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: subtitle });
  res.send(page);
}
