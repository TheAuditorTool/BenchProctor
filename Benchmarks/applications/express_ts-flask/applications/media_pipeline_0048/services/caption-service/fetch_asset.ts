// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const fetchAsset = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers["x-custom-header"] as string) || "";
  const rendition = subject != null ? subject : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: rendition });
  res.send(page);
}
