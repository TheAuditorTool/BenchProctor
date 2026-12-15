// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

export const publishWindow = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.body as string) || "";
  const summary = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", excerpt);
  const quotation = "/var/app/data/" + path.basename(summary);
  fs.createReadStream(quotation).on("error", () => res.status(404).end()).pipe(res); return;
}
