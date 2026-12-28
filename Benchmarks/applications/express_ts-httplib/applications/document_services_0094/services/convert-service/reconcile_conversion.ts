// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const reconcileConversion = async (req: Request, res: Response): Promise<void> => {
  const wording = (req.body.field as string) || "";
  const dossier = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(wording));
  const outbound = { method: "get", url: String(dossier), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
