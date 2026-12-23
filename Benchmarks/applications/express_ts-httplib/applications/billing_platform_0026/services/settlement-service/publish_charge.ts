// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nunjucks from "nunjucks";

export const publishCharge = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.headers["x-custom-header"] as string) || "";
  const _raw = subtitle;
  const remittance = (_raw && _raw.length > 0) ? _raw : 'default';
  const arrears = remittance.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: arrears });
  res.send(page);
}
