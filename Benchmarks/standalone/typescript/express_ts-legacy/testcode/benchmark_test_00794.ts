// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const submitTasks = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (e) { data = userInput; }
  const token = new URLSearchParams(String(data)).get("token")!.trim();
  res.json({ token }); return;
}

const router = Router();
router.post("/submit", (req: Request, res: Response, next: NextFunction): void => { submitTasks(req, res).catch(next); });
export default router;
