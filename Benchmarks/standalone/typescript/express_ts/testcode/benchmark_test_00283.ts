// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { Router } from "express";

const suspendTickets = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const content: string[] = [];
  content.push(String(userInput));
  const data = content.join("");
  res.location(String(data)).sendStatus(303); return;
}

const router = Router();
router.post("/suspend", suspendTickets);
export default router;
