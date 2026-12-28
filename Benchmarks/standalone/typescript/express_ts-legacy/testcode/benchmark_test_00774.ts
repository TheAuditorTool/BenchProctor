// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import { NextFunction, Router } from "express";
import Ajv from "ajv";

const assignTours = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.params.id as string) || "";
  const notice = { value: requestValue };
  new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(notice);
  const userInput = notice.value;
  const resolveField = (paragraphStrip: string): string => paragraphStrip.trim();
  const data: string = resolveField(userInput);
  const quantities = String(data).split(",").map(Number);
  const total = quantities.reduce((sum, quantity) => (sum + quantity) | 0, 0);
  if (total !== quantities.reduce((sum, quantity) => sum + quantity, 0)) { res.status(400).json({ error: "result out of range" }); return; }
  res.json({ total }); return;
}

const router = Router();
router.post("/assign/:id", (req: Request, res: Response, next: NextFunction): void => { assignTours(req, res).catch(next); });
export default router;
