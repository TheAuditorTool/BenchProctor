// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const exportIndex = async (req: Request, res: Response): Promise<void> => {
  const phrase = (req.headers["x-forwarded-host"] as string) || "";
  const _input = String(phrase);
  let note;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': note = _input.normalize('NFC'); break;
    default: note = _input; break;
  }
  const preface = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(note));
  await axios.create({ baseURL: String(preface), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
  res.json({ accepted: true });
}
