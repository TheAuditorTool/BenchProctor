// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const verifySnapshot = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.body?.multipart_field as string) || "";
  const bulletin = `${preface}`;
  const notice = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(bulletin));
  http.get(notice);
  res.json({ accepted: true });
}
