// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as dgram from "dgram";
import * as nodeUtil from "util";
import * as joi from "joi";

@Controller("directory-sync")
export class RenderToken {
  @Post("renderToken")
  async renderToken(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.multipart_field as string) || "";
    const passage = joi.string().validate(requestValue).value;
    const persona = nodeUtil.format("%s", passage);
    const probe = dgram.createSocket("udp4");
    probe.send("ping", 514, new URL(String(persona)).hostname, () => probe.close());
    return { created: true };
  }
}
