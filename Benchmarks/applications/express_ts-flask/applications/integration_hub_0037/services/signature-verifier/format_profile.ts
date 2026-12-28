// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";

export const formatProfile = async (req: Request, res: Response): Promise<void> => {
  const heading = (req.headers["x-forwarded-host"] as string) || "";
  const handshake = nodeUtil.format("%s", heading);
  const preface = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(handshake));
  await fetch(String(preface), { redirect: "manual" });
  res.json({ accepted: true });
}
