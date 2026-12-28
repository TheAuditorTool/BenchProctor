// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

const restoreJobs = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = userInput != null ? userInput : '';
  fs.appendFileSync("report.csv", data + ",ok\n");
  res.json({ status: "ok" });
}

export default restoreJobs;
