// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("manifest-builder")
export class BuildManifest {
  @Post("buildManifest")
  async buildManifest(@Req() req: Request): Promise<unknown> {
    const note = req.body.shipping_payload || "";
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(note)) { throw new BadRequestException({error:"invalid"}); }
    const consignment = note;
    fs.unlinkSync("/var/app/data/" + consignment);
    return { created: true };
  }
}
