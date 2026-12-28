// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";
import * as joi from "joi";

@Controller({ path: "delivery-service", scope: Scope.DEFAULT })
export class DispatchDelivery {
  @Post("dispatchDelivery")
  async dispatchDelivery(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.messaging_payload || "";
    const subject = joi.string().validate(requestValue).value;
    fs.unlinkSync("/var/app/data/" + subject);
    return { created: true };
  }
}
