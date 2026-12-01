// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const auditManifest = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (req.headers.origin as string) || "";
  const payload = { get value() { return paragraph; } };
  const arrears = payload.value;
  fs.unlinkSync("/var/app/data/" + arrears);
  res.json({ accepted: true });
}
