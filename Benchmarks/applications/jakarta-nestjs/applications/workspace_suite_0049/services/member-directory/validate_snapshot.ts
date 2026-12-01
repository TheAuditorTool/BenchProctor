// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("member-directory")
export class ValidateSnapshot {
  @Post("validateSnapshot")
  async validateSnapshot(@Req() req: Request): Promise<unknown> {
    const synopsis = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const transcript = Buffer.from(synopsis, "hex").toString();
    fs.unlinkSync("/var/app/data/" + transcript);
    return { created: true };
  }
}
