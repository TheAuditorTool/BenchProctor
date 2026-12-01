// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const verifyBundle = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.body.payload as string) || "";
  const _raw = paragraph;
  const backorder = (_raw && _raw.length > 0) ? _raw : 'default';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: backorder });
  res.send(page);
}
