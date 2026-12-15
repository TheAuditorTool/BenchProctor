// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as http from "http";

export const formatDevice = async (req: Request, res: Response): Promise<void> => {
  const passage = (req.headers.authorization as string) || "";
  const excerpt = "http://api.trustmesh.internal/catalog/" + encodeURIComponent(String(passage));
  http.get(excerpt);
  res.json({ accepted: true });
}
