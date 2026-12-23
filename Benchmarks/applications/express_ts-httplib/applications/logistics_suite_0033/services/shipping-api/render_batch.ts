// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const renderBatch = async (req: Request, res: Response): Promise<void> => {
  const excerpt = (req.body as string) || "";
  const chunks: string[] = [];
  chunks.push(String(excerpt));
  const consignment = chunks.join("");
  fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + consignment);
  res.json({ accepted: true });
}
