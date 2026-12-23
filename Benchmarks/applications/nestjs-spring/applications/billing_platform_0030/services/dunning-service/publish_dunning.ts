// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import axios from "axios";

@Controller()
export class PublishDunning {
  @Post()
  async publishDunning(@Req() req: Request): Promise<unknown> {
    const snippet = (await shared.mq.receive("app-events"));
    const arrears = (/^([\s\S]*)$/.exec(String(snippet)) as RegExpExecArray)[1];
    await axios.head(String(arrears), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
