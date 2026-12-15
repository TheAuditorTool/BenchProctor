// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const validateBatch = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body?.field as string) || "";
  const persona = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(subtitle));
  await axios.post(String(persona), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
