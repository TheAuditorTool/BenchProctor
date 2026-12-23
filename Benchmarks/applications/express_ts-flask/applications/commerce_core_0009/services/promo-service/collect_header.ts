// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const collectHeader = async (req: Request, res: Response): Promise<void> => {
  const paragraph = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  let backorder;
  try { backorder = JSON.parse(paragraph).value || ""; }
  catch (e) { backorder = String(paragraph); }
  const voucher = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  await axios.create({ baseURL: String(voucher), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
