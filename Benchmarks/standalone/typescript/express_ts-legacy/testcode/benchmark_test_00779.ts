// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";
import axios from "axios";

const createInspections = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const data = (/^([\s\S]*)$/.exec(String(userInput)) as RegExpExecArray)[1];
  await axios.head(String(data), { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/create/:id", (req: Request, res: Response, next: NextFunction): void => { createInspections(req, res).catch(next); });
export default router;
