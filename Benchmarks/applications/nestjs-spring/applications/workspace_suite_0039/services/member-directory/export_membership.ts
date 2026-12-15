// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as joi from "joi";

@Controller("member-directory")
export class ExportMembership {
  @Post("exportMembership")
  async exportMembership(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const headline = joi.string().validate(requestValue).value;
    const text: string = String(headline);
    const collected: string[] = [];
    let offset = 0;
    while (offset < text.length) { collected.push(text.slice(offset, offset + 4096)); offset += 4096; }
    const heading: string = collected.join('');
    const _record = JSON.parse(heading);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
