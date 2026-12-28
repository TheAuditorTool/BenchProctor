// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller()
export class NormalizeSnapshot {
  @Post()
  async normalizeSnapshot(@Req() req: Request): Promise<unknown> {
    const paragraph = process.env.BILLING_INPUT_0044 || "";
    const remittance = `${paragraph}`;
    const reportSpec = jsYaml.load(String(remittance), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
