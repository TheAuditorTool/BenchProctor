// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("directory-sync")
export class ValidateRoster {
  @Post("validateRoster")
  async validateRoster(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const lines: string[] = [];
    const collect = (line: string): void => { lines.push(line); };
    String(passage).split("\n").forEach(collect);
    const persona: string = lines.join("\n");
    const fileContent = fs.readFileSync("/var/app/data/" + persona, "utf8");
    return fileContent;
  }
}
