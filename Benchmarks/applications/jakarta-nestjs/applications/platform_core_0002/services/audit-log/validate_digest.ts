// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("audit-log")
export class ValidateDigest {
  @RequestMapping({ path: "validateDigest", method: RequestMethod.POST })
  async validateDigest(@Req() req: Request): Promise<unknown> {
    const subject = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const persona = String(subject).split(/[ \t]+/).join(" ");
    const fileContent = fs.readFileSync("/var/app/data/" + persona, "utf8");
    return fileContent;
  }
}
