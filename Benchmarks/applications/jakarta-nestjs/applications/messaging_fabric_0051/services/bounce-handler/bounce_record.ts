// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller({ path: "bounce-handler", scope: Scope.DEFAULT })
export class RecordBounce {
  @Post("recordBounce")
  async recordBounce(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.messaging_payload || "";
    const remark = joi.string().validate(requestValue).value;
    fs.unlinkSync("/var/app/data/" + remark);
    return { created: true };
  }
}
