// SPDX-License-Identifier: Apache-2.0
import { Request, Response } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

export const rotateReport = async (req: Request, res: Response): Promise<void> => {
  const phrase = process.env.INTEGRATIONS_INPUT_0030 || "";
  const received = { value: String(phrase), receivedAt: Date.now() };
  const { value: handshake } = received;
  const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
  res.json({ title: String(reportSpec?.title ?? "") }); return;
}
