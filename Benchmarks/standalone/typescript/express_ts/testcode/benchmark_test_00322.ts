// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";
import * as zod from "zod";
import { Router } from "express";

const rateLocations = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.body?.item?.value as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = String(userInput).split(/[ \t]+/).join(" ");
  net.connect(80, new URL(String(data)).hostname);
  res.json({ accepted: true });
}

const router = Router();
router.post("/rate", rateLocations);
export default router;
