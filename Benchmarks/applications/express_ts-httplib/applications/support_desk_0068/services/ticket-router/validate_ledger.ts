// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateLedger = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.headers.accept as string) || "";
  const grievance = String(wording).replace(/\u0000/g, "");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + String(grievance).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;") + "</section>"); return;
}
