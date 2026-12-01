// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";

export const renderWindow = async (req: Request, res: Response): Promise<void> => {
  const memo = ((req as any).files?.[0]?.originalname as string) || "";
  const _raw = memo;
  const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
  const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
