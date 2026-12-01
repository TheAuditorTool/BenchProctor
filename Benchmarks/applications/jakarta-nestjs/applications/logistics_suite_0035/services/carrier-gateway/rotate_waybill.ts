// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("carrier-gateway")
export class RotateWaybill {
  @Post("rotateWaybill")
  async rotateWaybill(@Req() req: Request): Promise<unknown> {
    const phrase = (req.body?.multipart_field as string) || "";
    const parts: string[] = [];
    for (const token of String(phrase).split(',')) { parts.push(token); }
    const parcel: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(parcel)) { throw new BadRequestException({error:"invalid"}); }
    const consignment = parcel;
    fs.writeFileSync("/var/uploads/" + consignment, "data");
    return { created: true };
  }
}
