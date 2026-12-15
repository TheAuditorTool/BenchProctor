// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const mergeSummary = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-forwarded-host"] as string) || "";
  const handshake = String(heading).split(",").map((part) => part.trim()).join(",");
  const subtitle = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  const outbound = { method: "get", url: String(subtitle), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
