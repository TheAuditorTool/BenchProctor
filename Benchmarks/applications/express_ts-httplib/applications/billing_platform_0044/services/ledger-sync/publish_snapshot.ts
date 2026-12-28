// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";

export const publishSnapshot = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await shared.mq.receive("app-events"));
  const remittance = String(paragraph).replace(/\u0000/g, "");
  const dunning = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remittance));
  await fetch(String(dunning), { redirect: "manual" });
  res.json({ accepted: true });
}
