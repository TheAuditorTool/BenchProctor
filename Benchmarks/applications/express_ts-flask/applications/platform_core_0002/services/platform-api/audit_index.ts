// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const auditIndex = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.headers.accept as string) || "";
  const _raw = subject;
  const persona = (_raw && _raw.length > 0) ? _raw : 'default';
  const page = nunjucks.renderString('<div class="bio">{{ bio }}</div>', { bio: persona });
  res.send(page);
}
