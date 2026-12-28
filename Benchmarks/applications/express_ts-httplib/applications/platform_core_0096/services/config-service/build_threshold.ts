// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as http from "http";

export const buildThreshold = async (req: Request, res: Response): Promise<void> => {
  const phrase = (await shared.mq.receive("app-events"));
  const transform = (v: string): string => v.trim();
  const handshake: string = transform(phrase);
  http.get(handshake);
  res.json({ accepted: true });
}
