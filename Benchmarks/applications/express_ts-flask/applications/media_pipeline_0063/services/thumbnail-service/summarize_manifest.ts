// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
import * as nodeSerialize from "node-serialize";

export const summarizeManifest = async (req: Request, res: Response): Promise<void> => {
  const snippet = (await shared.mq.receive("app-events"));
  const montage = String(snippet).split(",").map((part) => part.trim()).join(",");
  const _record = JSON.parse(montage);
  nodeSerialize.serialize(_record);
  res.json({ accepted: true });
}
