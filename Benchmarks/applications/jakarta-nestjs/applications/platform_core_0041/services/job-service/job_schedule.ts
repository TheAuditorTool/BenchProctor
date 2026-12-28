// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nunjucks from "nunjucks";
import Ajv from "ajv";

@Controller()
export class ScheduleJob {
  @Post()
  async scheduleJob(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.platform_payload || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const transcript = _requestDoc.value;
    const page = nunjucks.renderString('<div class="bio">{{ bio | safe }}</div>', { bio: transcript });
    return page;
  }
}
