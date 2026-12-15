// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const exportSubscription = async (req: Request, res: Response): Promise<void> => {
  const snippet = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const payload = { raw: snippet, get value() { return String(this.raw).normalize("NFC"); } };
  const bulletin = payload.value;
  const blurb = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
  const outbound = { method: "get", url: String(blurb), timeout: 5000, maxRedirects: 0 };
  await axios.request(outbound);
  res.json({ accepted: true });
}
