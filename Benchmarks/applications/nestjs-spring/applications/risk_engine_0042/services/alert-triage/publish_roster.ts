// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller()
export class PublishRoster {
  @Post()
  async publishRoster(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body.field as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const verdict = nodeUtil.format("%s", notice);
    fs.writeFileSync("/var/uploads/" + verdict, "data");
    return { created: true };
  }
}
