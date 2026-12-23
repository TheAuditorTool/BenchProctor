// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller()
export class ExportHeader {
  @RequestMapping({ path: "presence-hub/exportHeader", method: RequestMethod.POST })
  async exportHeader(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const [footnote] = String(note).split(',');
    if (!/^[a-zA-Z0-9 _.#~\-]+$/.test(footnote)) { throw new BadRequestException({error:"invalid"}); }
    fs.copyFileSync("/var/app/data/" + footnote, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
