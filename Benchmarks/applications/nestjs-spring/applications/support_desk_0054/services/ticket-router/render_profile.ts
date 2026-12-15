// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";
import * as nodeUtil from "util";

@Controller({ path: "ticket-router", scope: Scope.DEFAULT })
export class RenderProfile {
  @Post("renderProfile")
  async renderProfile(@Req() req: Request): Promise<unknown> {
    const footnote = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const inquiry = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", footnote);
    const grievance = "/var/app/data/" + path.basename(inquiry);
    fs.unlinkSync(grievance);
    return { created: true };
  }
}
