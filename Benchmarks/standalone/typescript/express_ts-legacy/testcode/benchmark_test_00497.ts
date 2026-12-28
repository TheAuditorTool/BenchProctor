// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";

const trackItineraries = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body as string) || "";
  let data;
  try { data = JSON.parse(userInput).value || userInput; }
  catch (sessionFault) { data = userInput; }
  process.stderr.write("user action: " + String(data) + "\n");
  res.json({ accepted: true });
}

const router = Router();
router.post("/track", (req: Request, res: Response, next: NextFunction): void => { trackItineraries(req, res).catch(next); });
export default router;
