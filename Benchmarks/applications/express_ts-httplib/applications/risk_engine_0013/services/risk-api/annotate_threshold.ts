// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const annotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const headline = ((req.body?.variables?.input) as string) || "";
  const verdict = `${headline}`;
  net.connect(80, new URL(String(verdict)).hostname);
  res.json({ accepted: true });
}
