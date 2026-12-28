// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class AnnotateIndex {
  @RequestMapping({ path: "revision-store/annotateIndex", method: RequestMethod.POST })
  async annotateIndex(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const byline = String(phrase).split(/[ \t]+/).join(" ");
    if (!/^(asc|desc|name|created)$/.test(String(byline))) { throw new BadRequestException({error:"invalid"}); }
    const fileContent = fs.readFileSync("/var/app/data/" + byline, "utf8");
    return fileContent;
  }
}
