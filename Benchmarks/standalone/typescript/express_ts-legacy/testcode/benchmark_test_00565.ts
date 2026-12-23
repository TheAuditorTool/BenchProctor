// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import { NextFunction, Router } from "express";

const tallyWarehouses = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.authorization as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const strip = String(userInput).split(',').filter((partLeaf) => partLeaf.length > 0);
  const data = strip.join(' ');
  let profile;
  try { profile = JSON.parse(String(data)); } catch (e) { res.status(400).json({ error: "malformed profile" }); return; }
  const city = String(profile?.address?.city ?? "").toUpperCase();
  res.json({ city }); return;
}

const router = Router();
router.post("/tally", (req: Request, res: Response, next: NextFunction): void => { tallyWarehouses(req, res).catch(next); });
export default router;
