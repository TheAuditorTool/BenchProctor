// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller()
export class ValidateBatch {
  @Post()
  async validateBatch(@Req() req: Request): Promise<unknown> {
    const summary = (req.headers.accept as string) || "";
    const grievance = String(summary).split(/[ \t]+/).join(" ");
    const reportSpecs = jsYaml.loadAll(String(grievance), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
