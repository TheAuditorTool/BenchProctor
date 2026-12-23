// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import Handlebars from "handlebars";

@Controller("retry-service")
export class QueueRetry {
  @Post("queueRetry")
  async queueRetry(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.integrations_payload || "";
    const headline = joi.string().validate(requestValue).value;
    const page = Handlebars.compile('<div class="bio">{{{bio}}}</div>')({ bio: headline });
    return page;
  }
}
