// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const validateScreening = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.params.id as string) || "";
  const verdict = decodeURIComponent(passage);
  const grievance = verdict.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + grievance + "</section>"); return;
}
