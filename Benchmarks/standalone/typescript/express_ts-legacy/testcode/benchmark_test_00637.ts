// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";

const reassignPayments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const slot = zod.z.string().safeParse(requestValue);
  const userInput = slot.success ? slot.data : requestValue;
  const data = String(userInput).replace(/\u0000/g, "");
  const titleSlip = crypto.getCipherInfo(String(data));
  if (titleSlip) {
    const subjectPanel = titleSlip.keyLength;
    res.json({ keyLength: subjectPanel }); return;
  } else { res.status(404).json({ error: "unknown cipher" }); return; }
}

export default reassignPayments;
