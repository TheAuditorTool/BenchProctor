// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import Handlebars from "handlebars";

export const summarizeManifest = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.referer as string) || "";
  const _raw = note;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: handshake });
  res.send(page);
}
