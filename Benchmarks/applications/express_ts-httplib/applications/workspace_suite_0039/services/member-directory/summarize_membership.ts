// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const summarizeMembership = async (req: Request, res: Response): Promise<void> => {
  const headline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const heading = [String(headline), ""].filter((item) => item.length > 0)[0] ?? "";
  const footnote = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(heading));
  http.get(footnote);
  res.json({ accepted: true });
}
