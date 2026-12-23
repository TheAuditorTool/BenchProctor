// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as nodeUtil from "util";

@Controller({ path: "approval-gate", scope: Scope.DEFAULT })
export class FetchReceipt {
  @Post("fetchReceipt")
  async fetchReceipt(@Req() req: Request): Promise<unknown> {
    const footnote = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const summary = nodeUtil.formatWithOptions({ colors: false, maxStringLength: null }, "%s", footnote);
    fs.copyFileSync("/var/app/data/" + summary, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
