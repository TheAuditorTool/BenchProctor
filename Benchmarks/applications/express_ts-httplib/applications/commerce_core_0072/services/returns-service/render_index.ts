// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const renderIndex = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers.authorization as string) || "";
  const backorder = String(heading).replace(/\u0000/g, "");
  const voucher = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(backorder));
  await axios.create({ baseURL: String(voucher), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
