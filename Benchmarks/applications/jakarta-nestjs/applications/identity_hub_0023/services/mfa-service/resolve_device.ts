// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller()
export class ResolveDevice {
  @Post()
  async resolveDevice(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const subtitle = joi.string().validate(requestValue).value;
    const persona = nodeUtil.format("%s", subtitle);
    const _record = JSON.parse(persona);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
