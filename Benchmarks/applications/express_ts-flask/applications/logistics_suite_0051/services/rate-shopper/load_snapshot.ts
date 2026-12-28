// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as net from "net";

export const loadSnapshot = async (req: Request, res: Response): Promise<void> => {
  const caption = (req.headers["x-forwarded-host"] as string) || "";
  const consignment = String(caption).split(/[ \t]+/).join(" ");
  net.connect(80, new URL(String(consignment)).hostname);
  res.json({ accepted: true });
}
