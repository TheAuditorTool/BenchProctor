// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const loadManifest = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers.authorization as string) || "";
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(phrase);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: handshake });
  res.send(page);
}
