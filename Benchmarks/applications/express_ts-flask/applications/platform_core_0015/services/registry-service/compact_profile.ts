// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const compactProfile = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.authorization as string) || "";
  const handshake = String(note).replace(/\u0000/g, "");
  if (!/^(asc|desc|name|created)$/.test(String(handshake))) { res.status(400).json({error:"invalid"}); return; }
  const persona = handshake;
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: persona });
  res.send(page);
}
