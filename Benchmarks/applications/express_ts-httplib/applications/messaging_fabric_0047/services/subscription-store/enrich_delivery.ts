// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import axios from "axios";

export const enrichDelivery = async (req: Request, res: Response): Promise<void> => {
  const tagline = (await shared.mq.receive("app-events"));
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(tagline).split("\n").forEach(collect);
  const bulletin: string = lines.join("\n");
  const subject = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
  await axios.create({ baseURL: String(subject), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
