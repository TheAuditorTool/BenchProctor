// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("log-shipper")
export class AnnotateManifest {
  @Post("annotateManifest")
  async annotateManifest(@Req() req: Request): Promise<unknown> {
    const subtitle = (req.headers["user-agent"] as string) || "";
    if (!/^(asc|desc|name|created)$/.test(String(subtitle))) { throw new BadRequestException({error:"invalid"}); }
    const cohort = subtitle;
    const fileContent = fs.readFileSync("/var/app/data/" + cohort, "utf8");
    return fileContent;
  }
}
