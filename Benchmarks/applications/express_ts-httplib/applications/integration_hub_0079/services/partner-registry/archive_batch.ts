// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const archiveBatch = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.headers.authorization as string) || "";
  const handshake = String(preface).split(",").map((part) => part.trim()).join(",");
  fs.writeFileSync("/var/uploads/" + handshake, "data");
  res.json({ accepted: true });
}
