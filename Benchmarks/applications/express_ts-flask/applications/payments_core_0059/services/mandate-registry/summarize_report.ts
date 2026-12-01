// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const summarizeReport = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.params.id as string) || "";
  const remittance = String(summary).replace(/\u0000/g, "");
  http.get(remittance);
  res.json({ accepted: true });
}
