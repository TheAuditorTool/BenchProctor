// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller()
export class PublishSnapshot {
  @Post()
  async publishSnapshot(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.field as string) || "";
    const paragraph = joi.string().validate(requestValue).value;
    const remittance = String(paragraph).replace(/\u0000/g, "");
    const page = Handlebars.compile('<div class="bio">{{bio}}</div>')({ bio: remittance });
    return page;
  }
}
