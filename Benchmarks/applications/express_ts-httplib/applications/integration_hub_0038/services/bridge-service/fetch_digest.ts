// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as fs from "fs";

export const fetchDigest = async (req: Request, res: Response): Promise<void> => {
  const passage = process.env.INTEGRATIONS_INPUT_0038 || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(passage);
  fs.writeFileSync("/var/uploads/" + handshake, "data");
  res.json({ accepted: true });
}
