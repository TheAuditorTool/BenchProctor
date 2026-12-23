// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const tagTaxonomy = async (req: Request, res: Response): Promise<void> => {
  const note = (req.body?.multipart_field as string) || "";
  const byline = decodeURIComponent(note);
  await fetch("http://preview-renderer:8000/render_preview", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
