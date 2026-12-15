// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as zod from "zod";
import axios from "axios";

export const rankAppointments = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.query.id as string) || "";
  const _boundInput = zod.z.string().safeParse(requestValue);
  const userInput = _boundInput.success ? _boundInput.data : requestValue;
  const tokens = String(userInput).split(',').filter((t) => t.length > 0);
  const data = tokens.join(' ');
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await axios.post(String(processed), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
