// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const auditIndex = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-forwarded-host"] as string) || "";
  const headline = String(caption).split(",").map((part) => part.trim()).join(",");
  const notice = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(headline));
  const outbound = { method: "get", url: String(notice), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
