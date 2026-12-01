// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as fs from "fs";

@Controller("workspace-api")
export class RotateBundle {
  @Post("rotateBundle")
  async rotateBundle(@Req() req: Request): Promise<unknown> {
    const citation = process.env.WORKSPACE_INPUT_0005 || "";
    const transform = (v: string): string => v.trim();
    const snippet: string = transform(citation);
    if (!/^(asc|desc|name|created)$/.test(String(snippet))) { throw new BadRequestException({error:"invalid"}); }
    const caption = snippet;
    fs.unlinkSync("/var/app/data/" + caption);
    return { created: true };
  }
}
