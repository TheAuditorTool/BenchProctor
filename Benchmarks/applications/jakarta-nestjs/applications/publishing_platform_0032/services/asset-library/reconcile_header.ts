// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller("asset-library")
export class ReconcileHeader {
  @Post("reconcileHeader")
  async reconcileHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const subject = joi.string().validate(requestValue).value;
    const byline = nodeUtil.format("%s", subject);
    await fetch(String(byline), { redirect: "manual" });
    return { created: true };
  }
}
