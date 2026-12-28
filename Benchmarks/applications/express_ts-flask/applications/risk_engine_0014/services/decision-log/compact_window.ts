// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const compactWindow = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.headers.accept as string) || "";
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: summary });
  res.send(page);
}
