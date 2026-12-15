// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import { Router } from "express";
import axios from "axios";

const trackBookings = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.accept as string) || "";
  const userInput = joi.string().validate(requestValue).value;
  const data = [String(userInput), ""].filter((item) => item.length > 0)[0] ?? "";
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await axios.post(String(processed), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}

const router = Router();
router.post("/track", trackBookings);
export default router;
