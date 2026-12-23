// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller({ path: "canary-controller", scope: Scope.DEFAULT })
export class PublishRelease {
  @Post("publishRelease")
  async publishRelease(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const memo = joi.string().validate(requestValue).value;
    const subject = String(memo).split(",").map((part) => part.trim()).join(",");
    const _record = JSON.parse(subject);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
