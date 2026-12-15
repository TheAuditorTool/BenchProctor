// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as nunjucks from "nunjucks";

export const normalizeHeader = async (req: Request, res: Response): Promise<void> => {
  const note = (req.headers.accept as string) || "";
  const heading = nodeUtil.format("%s", note);
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: heading });
  res.send(page);
}
