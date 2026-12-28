// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as nodeUtil from "util";

@Controller()
export class ReviewEditorial {
  @Post()
  async reviewEditorial(@Req() req: Request): Promise<unknown> {
    const preface = (await shared.mq.receive("app-events"));
    const byline = nodeUtil.format("%s", preface);
    await fetch("http://syndication-feed:8080/PushSyndication", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({publishing_payload: byline})});
    return { created: true };
  }
}
