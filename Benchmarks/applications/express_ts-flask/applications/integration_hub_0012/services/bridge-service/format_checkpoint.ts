// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as nodeUtil from "util";
import * as jsYaml from "js-yaml";

export const formatCheckpoint = async (req: Request, res: Response): Promise<void> => {
  const subtitle = (req.body as string) || "";
  const handshake = nodeUtil.format("%s", subtitle);
  const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
