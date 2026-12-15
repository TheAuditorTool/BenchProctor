// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as http from "http";
import * as nodeUtil from "util";

export const fetchRoster = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await shared.mq.receive("app-events"));
  const handshake = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", phrase);
  const paragraph = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  http.get(paragraph);
  res.json({ accepted: true });
}
