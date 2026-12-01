// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const resolveRoster = async (req: Request, res: Response): Promise<void> => {
  const footnote = (req.cookies?.session_token as string) || "";
  const bulletin = String(footnote).replace(/\u0000/g, "");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: bulletin });
  res.send(page);
}
