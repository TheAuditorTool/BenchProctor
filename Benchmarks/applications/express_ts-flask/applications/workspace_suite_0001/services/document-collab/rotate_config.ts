// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import axios from "axios";

export const rotateConfig = async (req: Request, res: Response): Promise<void> => {
  const passage = (await shared.mq.receive("app-events"));
  const heading = String(passage).split(",").map((part) => part.trim()).join(",");
  const blurb = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(heading));
  await axios.create({ baseURL: String(blurb), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
