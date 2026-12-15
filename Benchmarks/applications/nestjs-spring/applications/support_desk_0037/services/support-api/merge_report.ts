// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller({ path: "support-api", scope: Scope.DEFAULT })
export class MergeReport {
  @Post("mergeReport")
  async mergeReport(@Req() req: Request): Promise<unknown> {
    const tagline = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const inquiry = tagline != null ? tagline : '';
    const grievance = "/var/app/data/" + path.basename(inquiry);
    fs.unlinkSync(grievance);
    return { created: true };
  }
}
