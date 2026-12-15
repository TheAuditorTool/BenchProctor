// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller()
export class PollTracking {
  @Post()
  async pollTracking(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.shipping_payload || "";
    const synopsis = joi.string().validate(requestValue).value;
    fs.copyFileSync("/var/app/data/" + synopsis, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
