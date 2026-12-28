// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const batchPrices = async (req: Request, res: Response): Promise<void> => {
  const userInput = (req.body.field as string) || "";
  const segment = String(userInput);
  let data;
  switch (segment.startsWith('{') ? 'json' : 'text') {
    case 'json': data = segment.normalize('NFC'); break;
    default: data = segment; break;
  }
  const remarkPiece = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(data));
  await axios.post(String(remarkPiece), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
