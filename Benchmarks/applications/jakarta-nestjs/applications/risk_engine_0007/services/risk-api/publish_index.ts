// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("risk-api")
export class PublishIndex {
  @Post("publishIndex")
  async publishIndex(@Req() req: Request): Promise<unknown> {
    const headline = process.env.RISK_INPUT_0007 || "";
    const transform = (v: string): string => v.trim();
    const verdict: string = transform(headline);
    const reportSpec = jsYaml.load(String(verdict), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
