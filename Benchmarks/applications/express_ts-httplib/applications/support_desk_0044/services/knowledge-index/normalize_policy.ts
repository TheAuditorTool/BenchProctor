// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const normalizePolicy = async (req: Request, res: Response): Promise<void> => {
  const citation = (req.body.field as string) || "";
  const grievance = `${citation}`;
  const inquiry = "/var/app/data/" + path.basename(grievance);
  const fileContent = fs.readFileSync(inquiry, "utf8");
  res.send(fileContent);
}
