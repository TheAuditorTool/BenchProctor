// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const loadWindow = async (req: Request, res: Response): Promise<void> => {
  const summary = (req.body as string) || "";
  const payload = { get value() { return summary; } };
  const grievance = payload.value;
  JSON.parse(grievance);
  res.json({ accepted: true });
}
