// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const createDrivers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const _raw = userInput;
  const data = (_raw && _raw.length > 0) ? _raw : 'default';
  const processed = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
  req.app.set("announcement", String(processed));
  res.json({ accepted: true });
}
