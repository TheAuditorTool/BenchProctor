// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const enqueueTranscode = async (req: Request, res: Response): Promise<void> => {
  const preface = (req.query.id as string) || "";
  let rendition;
  try { rendition = JSON.parse(preface).value || preface; }
  catch (e) { rendition = preface; }
  await fetch("http://thumbnail-service:8080/render_thumbnail", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({media_payload: rendition})});
  res.json({ accepted: true });
}
