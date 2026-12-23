// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as nodeUtil from "util";

@Controller()
export class BuildProfile {
  @Post(":id")
  async buildProfile(@Req() req: Request): Promise<unknown> {
    const notice = (req.params.id as string) || "";
    const verdict = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", notice);
    http.get(verdict);
    return { created: true };
  }
}
