// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("carrier-gateway")
export class RotateRecord {
  @Post("rotateRecord")
  async rotateRecord(@Req() req: Request): Promise<unknown> {
    const wording = (req.query.id as string) || "";
    const parts: string[] = [];
    for (const token of String(wording).split(',')) { if (token !== '') { parts.push(token); } }
    const parcel: string = parts.join(',');
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(parcel)) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + parcel, "data");
    return { created: true };
  }
}
