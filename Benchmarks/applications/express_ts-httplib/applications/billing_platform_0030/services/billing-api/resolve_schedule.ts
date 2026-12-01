// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const resolveSchedule = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.cookies?.session_token as string) || "";
  const arrears = snippet != null ? snippet : '';
  const fileContent = fs.readFileSync("/var/app/data/" + arrears, "utf8");
  res.send(fileContent);
}
