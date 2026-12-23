// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";

export const tagTaxonomy = async (req: Request, res: Response): Promise<void> => {
  const note = (req.query.id as string) || "";
  const _input = String(note);
  let byline;
  switch (_input.startsWith('{') ? 'json' : 'text') {
    case 'json': byline = _input.normalize('NFC'); break;
    default: byline = _input; break;
  }
  await fetch("http://preview-renderer:8080/render_preview", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
  res.json({ accepted: true });
}
