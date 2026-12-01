// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("approval-gate")
export class PublishRoster {
  @Post("publishRoster")
  async publishRoster(@Req() req: Request): Promise<unknown> {
    const synopsis = (req.body.field as string) || "";
    fs.writeFileSync("/var/uploads/" + synopsis, "data");
    return { created: true };
  }
}
