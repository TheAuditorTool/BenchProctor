// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller({ path: "archive-store", scope: Scope.DEFAULT })
export class PublishSchedule {
  @Post("publishSchedule")
  async publishSchedule(@Req() req: Request): Promise<unknown> {
    const excerpt = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const payload = { raw: excerpt, get value() { return String(this.raw).normalize("NFC"); } };
    const dossier = payload.value;
    if (!/^(asc|desc|name|created)$/.test(String(dossier))) { throw new BadRequestException({error:"invalid"}); }
    fs.copyFileSync("/var/app/data/" + dossier, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
