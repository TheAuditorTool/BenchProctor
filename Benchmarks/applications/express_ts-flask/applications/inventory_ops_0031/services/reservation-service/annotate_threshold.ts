// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const annotateThreshold = async (req: Request, res: Response): Promise<void> => {
  const summary = (await shared.mq.receive("app-events"));
  const text: string = String(summary);
  const collected: string[] = [];
  let offset = 0;
  while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
  const restock: string = collected.join('');
  const backorder = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(restock));
  await fetch(String(backorder), { redirect: "manual" });
  res.json({ accepted: true });
}
