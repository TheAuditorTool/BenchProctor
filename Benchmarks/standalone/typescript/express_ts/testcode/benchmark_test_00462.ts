// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const transferWorkorders = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = userInput != null ? userInput : '';
  const cell = /^[=+\-@\t\r]/.test(String(data)) ? "'" + String(data) : String(data);
  fs.appendFileSync("report.csv", '"' + cell.replace(/"/g, '""') + '",ok\n');
  res.json({ status: "ok" });
}
