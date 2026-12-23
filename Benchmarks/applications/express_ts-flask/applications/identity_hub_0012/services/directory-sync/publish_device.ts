// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const publishDevice = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body.field as string) || "";
  const persona = [String(passage), ""].filter((item) => item.length > 0)[0] ?? "";
  const summary = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(persona));
  const outbound = { method: "get", url: String(summary), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
