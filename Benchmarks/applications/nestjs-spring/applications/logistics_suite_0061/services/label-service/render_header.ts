// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller("label-service")
export class RenderHeader {
  @Post("renderHeader")
  async renderHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const parcel = nodeUtil.format("%s", subject);
    await fetch(String(parcel), { redirect: "manual" });
    return { created: true };
  }
}
