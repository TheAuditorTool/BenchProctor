// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as nodeUtil from "util";
import axios from "axios";

export const exportStream = async (req: Request, res: Response): Promise<void> => {
  const paragraph = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
  const montage = nodeUtil.format("%s", paragraph);
  const rendition = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(montage));
  await axios.post(String(rendition), { event: "report.ready" }, { timeout: 5000, maxRedirects: 0 });
  res.json({ accepted: true });
}
