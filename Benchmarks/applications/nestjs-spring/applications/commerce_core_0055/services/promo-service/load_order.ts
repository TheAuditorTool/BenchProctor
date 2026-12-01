// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("promo-service")
export class LoadOrder {
  @Post("loadOrder")
  async loadOrder(@Req() req: Request): Promise<unknown> {
    const transcript = (req.query.id as string) || "";
    const [backorder] = String(transcript).split(',');
    const reportSpec = jsYaml.load(String(backorder), { schema: jsYaml.JSON_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
