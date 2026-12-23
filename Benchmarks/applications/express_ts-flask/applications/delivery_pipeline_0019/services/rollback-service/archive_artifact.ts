// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

export const archiveArtifact = async (req: Request, res: Response): Promise<void> => {
  const requestValue = (req.headers.origin as string) || "";
  const memo = joi.string().validate(requestValue).value;
  const subject = nodeUtil.format("%s", memo);
  const summary = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(subject));
  await fetch(String(summary), { redirect: "manual" });
  res.json({ accepted: true });
}
