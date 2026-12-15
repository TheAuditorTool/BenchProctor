// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const validateSecret = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.referer as string) || "";
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: note });
  res.send(page);
}
