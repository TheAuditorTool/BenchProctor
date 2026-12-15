// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const loadRoster = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.body?.payload as string) || "";
  function normalize(value: string): string { return value.normalize("NFC"); }
  const handshake: string = normalize(heading);
  res.set("Content-Type", "text/html; charset=utf-8");
  res.end("<section>" + handshake + "</section>"); return;
}
