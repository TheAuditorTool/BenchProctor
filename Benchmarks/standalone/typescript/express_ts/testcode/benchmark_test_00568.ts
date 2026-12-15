// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as crypto from "crypto";
import * as zod from "zod";
import { Router } from "express";

const reassignBalances = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers["x-forwarded-for"] as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const payload = { raw: userInput, get value() { return String(this.raw).normalize("NFC"); } };
  const data = payload.value;
  const entropyArray = crypto.getRandomValues(new Uint8Array(16));
  const entropyBytes = Buffer.from(entropyArray);
  const token = entropyBytes.toString("hex");
  res.json({ token, label: String(data) });
}

const router = Router();
router.post("/reassign", reassignBalances);
export default router;
