// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const compactManifest = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers["x-custom-header"] as string) || "";
  const tagline = String(headline).split(/[ \t]+/).join(" ");
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: tagline });
  res.send(page);
}
