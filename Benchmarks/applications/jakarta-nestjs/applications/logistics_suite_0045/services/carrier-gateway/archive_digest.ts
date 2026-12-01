// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("carrier-gateway")
export class ArchiveDigest {
  @Post("archiveDigest")
  async archiveDigest(@Req() req: Request): Promise<unknown> {
    const preface = (await db.query("SELECT text FROM comments WHERE post_id = $1", [1])).rows[0].text;
    let parcel;
    try { parcel = JSON.parse(preface).value || preface; }
    catch (e) { parcel = preface; }
    if (!/^(asc|desc|name|created)$/.test(String(parcel))) { throw new BadRequestException({error:"invalid"}); }
    const consignment = parcel;
    fs.writeFileSync("/var/uploads/" + consignment, "data");
    return { created: true };
  }
}
