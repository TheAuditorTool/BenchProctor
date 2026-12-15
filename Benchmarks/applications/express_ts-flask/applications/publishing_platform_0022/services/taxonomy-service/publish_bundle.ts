// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const publishBundle = async (req: Request, res: Response): Promise<void> => {
  const notice = (req.body as string) || "";
  const transform = (v: string): string => v.trim();
  const addendum: string = transform(notice);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: addendum });
  res.send(page);
}
