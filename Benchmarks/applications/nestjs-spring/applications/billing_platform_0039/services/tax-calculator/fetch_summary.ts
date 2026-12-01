// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("tax-calculator")
export class FetchSummary {
  @Post("fetchSummary")
  async fetchSummary(@Req() req: Request): Promise<unknown> {
    const paragraph = process.env.BILLING_INPUT_0039 || "";
    const arrears = paragraph != null ? paragraph : '';
    const reportSpec = jsYaml.load(String(arrears), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
