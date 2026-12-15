// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeSerialize from "node-serialize";

export const validateThreshold = async (req: Request, res: Response): Promise<void> => {
  const tagline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
  const [gauge] = String(tagline).split(',');
  const _record = JSON.parse(gauge);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
