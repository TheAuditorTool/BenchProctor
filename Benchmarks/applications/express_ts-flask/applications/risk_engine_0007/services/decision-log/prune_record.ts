// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as joi from "joi";
import axios from "axios";

export const pruneRecord = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const headline = joi.string().validate(requestValue).value;
  const received = { value: String(headline), receivedAt: Date.now() };
  const { value: verdict } = received;
  const grievance = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(verdict));
  await axios.post(String(grievance), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
