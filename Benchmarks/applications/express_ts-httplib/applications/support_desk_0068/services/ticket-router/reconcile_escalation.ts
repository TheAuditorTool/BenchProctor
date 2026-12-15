// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const reconcileEscalation = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.body as string) || "";
  const grievance = [String(wording), ""].filter((item) => item.length > 0)[0] ?? "";
  if (!/^(asc|desc|name|created)$/.test(String(grievance))) { res.status(400).json({error:"invalid"}); return; }
  const inquiry = grievance;
  fs.createReadStream("/var/app/data/" + inquiry).on("error", () => res.status(404).end()).pipe(res); return;
}
