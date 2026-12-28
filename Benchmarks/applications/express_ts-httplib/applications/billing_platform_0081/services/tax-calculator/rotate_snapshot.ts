// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const rotateSnapshot = async (req: Request, res: Response): Promise<void> => {
  const memo = (req.headers["x-forwarded-host"] as string) || "";
  let arrears;
  try { arrears = JSON.parse(memo).value || memo; }
  catch (e) { arrears = memo; }
  const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(arrears));
  const outbound = { method: "get", url: String(dunning), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
