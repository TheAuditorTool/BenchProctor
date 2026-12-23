// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const archiveBatch = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.params.id as string) || "";
  const backorder = preface != null ? preface : '';
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: backorder });
  res.send(page);
}
