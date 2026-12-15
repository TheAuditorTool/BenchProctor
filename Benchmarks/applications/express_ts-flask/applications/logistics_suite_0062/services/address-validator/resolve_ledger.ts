// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const resolveLedger = async (req: Request, res: Response): Promise<void> => {
  const tagline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const parcel = String(tagline).split(",").map((part) => part.trim()).join(",");
  const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
  await axios.post(String(consignment), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
