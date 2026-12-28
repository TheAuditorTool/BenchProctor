// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const collectRoster = async (req: Request, res: Response): Promise<void> => {
  const subject = (req.body.field as string) || "";
  const lines: string[] = [];
  const collect = (line: string): void => { lines.push(line); };
  String(subject).split("\n").forEach(collect);
  const parcel: string = lines.join("\n");
  const consignment = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(parcel));
  http.get(consignment);
  res.json({ accepted: true });
}
