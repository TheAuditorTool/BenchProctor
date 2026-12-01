// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const loadShipment = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.referer as string) || "";
  const consignment = preface.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + consignment + "</section>"); return;
}
