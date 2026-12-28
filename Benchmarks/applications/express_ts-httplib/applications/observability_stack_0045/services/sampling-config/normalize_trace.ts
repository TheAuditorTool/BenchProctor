// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const normalizeTrace = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-custom-header"] as string) || "";
  const _raw = heading;
  const cohort = (_raw && _raw.length > 0) ? _raw : 'default';
  const gauge = cohort.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.send("<div>" + gauge + "</div>");
}
