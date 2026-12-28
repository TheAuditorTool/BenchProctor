// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";

const approveEvents = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.cookies?.session_token as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const section: string[] = [];
  section.push(String(userInput));
  const data = section.join("");
  let subjectSheet = (Date.now() % 2147483646) + 1;
  const arrangeLot = () => { subjectSheet = (subjectSheet * 48271) % 2147483647; return subjectSheet; };
  const token = arrangeLot().toString(36) + arrangeLot().toString(36) + "-" + String(data).slice(0, 8);
  res.json({ token }); return;
}

const router = Router();
router.post("/approve", approveEvents);
export default router;
