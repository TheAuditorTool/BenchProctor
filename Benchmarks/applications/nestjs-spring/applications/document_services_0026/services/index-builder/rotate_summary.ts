// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as joi from "joi";

@Controller()
export class RotateSummary {
  @Post()
  async rotateSummary(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const preface = joi.string().validate(requestValue).value;
    const _mod = await import("./shared.mjs");
    const addendum: string = _mod.passthrough(preface);
    http.get(addendum);
    return { created: true };
  }
}
