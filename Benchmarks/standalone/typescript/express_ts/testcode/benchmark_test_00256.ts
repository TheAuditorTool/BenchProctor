// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const archiveEstimates = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.params.id as string) || "";
  const data = `${userInput}`;
  const fingerprint = crypto.hash("sha256", String(data));
  res.json({ fingerprint }); return;
}

export default archiveEstimates;
