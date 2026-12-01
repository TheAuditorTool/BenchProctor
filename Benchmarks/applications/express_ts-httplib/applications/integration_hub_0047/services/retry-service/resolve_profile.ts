// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const resolveProfile = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body.payload as string) || "";
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: subtitle });
  res.send(page);
}
