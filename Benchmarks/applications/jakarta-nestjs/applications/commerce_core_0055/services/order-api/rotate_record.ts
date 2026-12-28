// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller()
export class RotateRecord {
  @Post()
  async rotateRecord(@Req() req: Request): Promise<unknown> {
    const transcript = (req.headers["x-forwarded-host"] as string) || "";
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(transcript).split("\n").forEach(collect);
    const backorder: string = lines.join("\n");
    const reportSpecs = jsYaml.loadAll(String(backorder), null, { schema: jsYaml.CORE_SCHEMA }) as Array<{ title?: unknown } | null>;
    return { titles: reportSpecs.map((spec) => String(spec?.title ?? "")) };
  }
}
