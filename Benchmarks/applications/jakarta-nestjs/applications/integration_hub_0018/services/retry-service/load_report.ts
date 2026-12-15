// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller()
export class LoadReport {
  @Post()
  async loadReport(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const note = joi.string().validate(requestValue).value;
    const handshake = note != null ? note : '';
    const _record = JSON.parse(handshake);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
