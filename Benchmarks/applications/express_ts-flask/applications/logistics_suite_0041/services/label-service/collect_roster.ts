// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const collectRoster = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body as string) || "";
  const consignment = "/var/app/data/" + path.basename(passage);
  const fileContent = fs.readFileSync(consignment, "utf8");
  res.send(fileContent);
}
