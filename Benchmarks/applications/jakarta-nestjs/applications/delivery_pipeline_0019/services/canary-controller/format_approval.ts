// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller({ path: "canary-controller", scope: Scope.DEFAULT })
export class FormatApproval {
  @Post("formatApproval")
  async formatApproval(@Req() req: Request): Promise<unknown> {
    const memo = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const subject = String(memo).split(/[ \t]+/).join(" ");
    fs.renameSync("/var/app/uploads/incoming.part", "/var/app/data/" + subject);
    return { created: true };
  }
}
