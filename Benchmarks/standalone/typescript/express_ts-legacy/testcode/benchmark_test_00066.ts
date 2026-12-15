// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as dgram from "dgram";
import { NextFunction, Router } from "express";

const planTrips = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const data = userInput != null ? userInput : '';
  const probe = dgram.createSocket("udp4");
  probe.send("ping", 514, new URL(String(data)).hostname, () => probe.close());
  res.json({ accepted: true });
}

const router = Router();
router.post("/plan", (req: Request, res: Response, next: NextFunction): void => { planTrips(req, res).catch(next); });
export default router;
