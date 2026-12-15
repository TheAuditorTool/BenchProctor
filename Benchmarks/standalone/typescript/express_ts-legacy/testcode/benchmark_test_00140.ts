// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const reschedulePositions = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const fields = new Map([["value", String(userInput)]]);
  const data = fields.get("value") ?? "";
  crypto.createHash("md5").update(data).digest("hex");
  res.json({ accepted: true });
}

export default reschedulePositions;
