// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const validateMacro = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.params.id as string) || "";
  const grievance: string = await new Promise<string>((resolve) => setImmediate(resolve, String(wording)));
  const inquiry = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(grievance));
  const outbound = { method: "get", url: String(inquiry), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
