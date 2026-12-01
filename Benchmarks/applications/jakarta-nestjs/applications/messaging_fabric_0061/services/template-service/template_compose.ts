// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("template-service")
export class ComposeTemplate {
  @Post("composeTemplate")
  async composeTemplate(@Req() req: Request): Promise<unknown> {
    const snippet = req.body.messaging_payload || "";
    http.get(snippet);
    return { created: true };
  }
}
