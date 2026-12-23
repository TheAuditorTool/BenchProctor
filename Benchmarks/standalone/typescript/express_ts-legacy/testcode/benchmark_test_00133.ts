// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const closeDevices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  function resolveColumn(segment: string): string { return segment.normalize("NFC"); }
  const data: string = resolveColumn(userInput);
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

export default closeDevices;
