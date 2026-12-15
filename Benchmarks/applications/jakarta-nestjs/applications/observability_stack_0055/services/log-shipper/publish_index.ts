// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller({ path: "log-shipper", scope: Scope.DEFAULT })
export class PublishIndex {
  @Post("publishIndex")
  async publishIndex(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const notice = joi.string().validate(requestValue).value;
    const [gauge] = String(notice).split(',');
    nodeSerialize.unserialize(gauge);
    return { created: true };
  }
}
