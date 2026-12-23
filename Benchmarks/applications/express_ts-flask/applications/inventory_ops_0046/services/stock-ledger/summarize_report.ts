// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const summarizeReport = async (req: Request, res: Response): Promise<void> => {
  const snippet = (req.headers["x-custom-header"] as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const restock: string = normalize(snippet);
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
  await axios.create({ baseURL: String(backorder), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
