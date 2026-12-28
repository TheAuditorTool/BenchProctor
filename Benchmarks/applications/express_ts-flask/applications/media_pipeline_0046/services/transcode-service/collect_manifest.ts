// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import axios from "axios";

export const collectManifest = async (req: Request, res: Response): Promise<void> => {
  const remark = (req.params.id as string) || "";
  const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(remark));
  await axios.post(String(rendition), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
