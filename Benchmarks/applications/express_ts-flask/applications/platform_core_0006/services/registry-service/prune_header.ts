// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as http from "http";

export const pruneHeader = async (req: Request, res: Response): Promise<void> => {
  const transcript = (await shared.mq.receive("app-events"));
  const [handshake] = String(transcript).split(',');
  http.get(handshake);
  res.json({ accepted: true });
}
