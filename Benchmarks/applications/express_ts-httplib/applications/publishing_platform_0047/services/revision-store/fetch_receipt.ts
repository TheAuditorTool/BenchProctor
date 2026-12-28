// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const fetchReceipt = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.query.id as string) || "";
  const options = Object.assign({ value: "", mode: "plain" }, { value: String(synopsis) });
  const byline = options.value;
  const addendum = "/var/app/data/" + path.basename(byline);
  fs.copyFileSync(addendum, "/var/app/exports/latest-report.txt");
  res.json({ accepted: true });
}
