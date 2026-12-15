// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const publishDigest = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-custom-header"] as string) || "";
  const ledger = String(heading).replace(/\u0000/g, "");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: ledger });
  res.send(page);
}
