// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("dashboard-api")
export class PublishSummary {
  @Post("publishSummary")
  async publishSummary(@Req() req: Request): Promise<unknown> {
    const memo = (req.body?.payload as string) || "";
    const [cohort] = String(memo).split(',');
    const reportSpec = jsYaml.load(String(cohort), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
