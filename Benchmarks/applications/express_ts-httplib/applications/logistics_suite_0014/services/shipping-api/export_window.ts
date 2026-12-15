// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";

export const exportWindow = async (req: Request, res: Response): Promise<void> => {
  const transcript = (req.headers.accept as string) || "";
  const transform = (v: string): string => v.trim();
  const parcel: string = transform(transcript);
  const consignment = "/var/app/data/" + path.basename(parcel);
  fs.unlinkSync(consignment);
  res.json({ accepted: true });
}
