// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const fetchApproval = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.params.id as string) || "";
  const phrase = passage != null ? passage : '';
  const caption = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(phrase));
  await axios.create({ baseURL: String(caption), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
