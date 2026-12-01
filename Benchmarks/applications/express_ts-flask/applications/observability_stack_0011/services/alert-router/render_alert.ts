// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const renderAlert = async (req: Request, res: Response): Promise<void> => {
  const caption = process.env.TELEMETRY_INPUT_0011 || "";
  const gauge = String(caption).slice(0, 200);
  http.get(gauge);
  res.json({ accepted: true });
}
