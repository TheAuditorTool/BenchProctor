// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";
import * as jsYamlJsTypes from "js-yaml-js-types";

@Controller("bridge-service")
export class CompactReport {
  @Post("compactReport")
  async compactReport(@Req() req: Request): Promise<unknown> {
    const passage = (req.headers.host as string) || "";
    const transform = (v: string): string => v.trim();
    const handshake: string = transform(passage);
    const reportSpec = jsYaml.load(String(handshake), { schema: jsYaml.DEFAULT_SCHEMA.extend(jsYamlJsTypes.all) }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
