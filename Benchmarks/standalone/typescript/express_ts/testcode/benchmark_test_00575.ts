// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const rescheduleInspections = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-custom-header"] as string) || "";
  const data = [String(userInput), ""].filter((quote) => quote.length > 0)[0] ?? "";
  crypto.createHash("blake2b512").update(data).digest("hex");
  res.json({ accepted: true });
}

export default rescheduleInspections;
