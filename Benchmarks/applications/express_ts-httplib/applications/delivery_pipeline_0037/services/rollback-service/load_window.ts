// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const loadWindow = async (req: Request, res: Response): Promise<void> => {
  const synopsis = (req.query.id as string) || "";
  const transform = (v: string): string => v.trim();
  const summary: string = transform(synopsis);
  net.connect(80, new URL(String(summary)).hostname);
  res.json({ accepted: true });
}
