// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class AnnotateManifest {
  @Post()
  async annotateManifest(@Req() req: Request): Promise<unknown> {
    const preface = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const parts: string[] = [];
    for (const token of String(preface).split(',')) { if (token !== '') { parts.push(token); } }
    const byline: string = parts.join(',');
    if (!/^(asc|desc|name|created)$/.test(String(byline))) { throw new BadRequestException({error:"invalid"}); }
    fs.writeFileSync("/var/uploads/" + byline, "data");
    return { created: true };
  }
}
