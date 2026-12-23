// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const renderConfig = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers["x-forwarded-host"] as string) || "";
  const heading = String(passage).split(",").map((part) => part.trim()).join(",");
  const outbound = { method: "get", url: String(heading), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
