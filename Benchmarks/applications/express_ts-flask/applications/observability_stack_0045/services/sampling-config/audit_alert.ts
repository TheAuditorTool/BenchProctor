// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const auditAlert = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body as string) || "";
  fs.createReadStream("/var/app/data/" + heading).on("error", () => res.status(404).end()).pipe(res); return;
}
