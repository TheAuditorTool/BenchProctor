// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller("bounce-handler")
export class EnrichSubscription {
  @Post("enrichSubscription")
  async enrichSubscription(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const tagline = joi.string().validate(requestValue).value;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(tagline).split("\n").forEach(collect);
    const bulletin: string = lines.join("\n");
    const _record = JSON.parse(bulletin);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
