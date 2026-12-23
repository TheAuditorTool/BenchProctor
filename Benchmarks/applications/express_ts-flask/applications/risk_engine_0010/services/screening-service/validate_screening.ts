// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateScreening = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-custom-header"] as string) || "";
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(passage).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}
