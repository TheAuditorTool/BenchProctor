// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

const extendRatings = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.headers["x-forwarded-host"] as string) || "";
  const [data] = String(userInput).split(',');
  const processed = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  const outbound = { method: "get", url: String(processed), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}

export default extendRatings;
