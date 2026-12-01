// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller("transform-service")
export class ValidateWebhook {
  @Post("validateWebhook")
  async validateWebhook(@Req() req: Request): Promise<unknown> {
    const excerpt = (req.body?.multipart_field as string) || "";
    const handshake = nodeUtil.format("%s", excerpt);
    fs.unlinkSync("/var/app/data/" + handshake);
    return { created: true };
  }
}
