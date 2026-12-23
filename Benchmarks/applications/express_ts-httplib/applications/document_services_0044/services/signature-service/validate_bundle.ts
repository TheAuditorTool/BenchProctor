// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const validateBundle = async (req: Request, res: Response): Promise<void> => {
  const phrase = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const payload = { raw: phrase, get value() { return String(this.raw).normalize("NFC"); } };
  const dossier = payload.value;
  const addendum = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(dossier));
  http.get(addendum);
  res.json({ accepted: true });
}
