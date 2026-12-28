// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

export const normalizeReport = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.accept as string) || "";
  const remittance = nodeUtil.format("%s", paragraph);
  fs.createReadStream("/var/app/data/" + remittance).on("error", () => res.status(404).end()).pipe(res); return;
}
