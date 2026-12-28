// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const purgeCdn = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.body?.multipart_field as string) || "";
  const parts: string[] = [];
  for (const token of String(passage).split(',')) { if (token !== '') { parts.push(token); } }
  const rendition: string = parts.join(',');
  await fetch("http://stream-packager:8080/build_manifest", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
