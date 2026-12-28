// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";

const reassignCustomers = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = String(userInput).replace(/\u0000/g, "");
  const fingerprint = crypto.hash("md5", String(data));
  res.json({ fingerprint }); return;
}

export default reassignCustomers;
