// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as jsYaml from "js-yaml";

@Controller("message-api")
export class PublishMessage {
  @Post("publishMessage")
  async publishMessage(@Req() req: Request): Promise<unknown> {
    const tagline = req.body.messaging_payload || "";
    const reportSpec = jsYaml.load(String(tagline), { schema: jsYaml.CORE_SCHEMA }) as { title?: unknown } | null;
    return { title: String(reportSpec?.title ?? "") };
  }
}
