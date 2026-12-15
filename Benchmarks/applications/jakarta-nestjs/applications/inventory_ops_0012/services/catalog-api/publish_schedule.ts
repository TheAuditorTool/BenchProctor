// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, ForbiddenException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("catalog-api")
export class PublishSchedule {
  @Post("publishSchedule")
  async publishSchedule(@Req() req: Request): Promise<unknown> {
    const phrase = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    const _input = String(phrase);
    let backorder;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': backorder = _input.normalize('NFC'); break;
      default: backorder = _input; break;
    }
    const allowedFiles = new Set(["config.json", "index.html", "readme.md"]);
    if (!allowedFiles.has(backorder)) { throw new ForbiddenException({error:"forbidden"}); }
    const restock = "/var/app/data/" + backorder;
    fs.renameSync("/var/app/uploads/incoming.part", restock);
    return { created: true };
  }
}
