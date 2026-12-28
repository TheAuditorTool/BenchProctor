// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const verifyBatch = async (req: Request, res: Response): Promise<void> => {
  const headline = (req.headers.authorization as string) || "";
  const fileContent = fs.readFileSync("/var/app/data/" + headline, "utf8");
  res.send(fileContent);
}
