// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const compactPolicy = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers.accept as string) || "";
  const bulletin = String(transcript).split(/[ \t]+/).join(" ");
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: bulletin });
  res.send(page);
}
