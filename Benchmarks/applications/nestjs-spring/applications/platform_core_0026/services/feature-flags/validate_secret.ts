// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller()
export class ValidateSecret {
  @RequestMapping({ path: "feature-flags/validateSecret", method: RequestMethod.POST })
  async validateSecret(@Req() req: Request): Promise<unknown> {
    const note = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const persona = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", note);
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + persona);
    return { created: true };
  }
}
