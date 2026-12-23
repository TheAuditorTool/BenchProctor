// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";
import * as path from "path";

@Controller()
export class LoadCheckpoint {
  @Post()
  async loadCheckpoint(@Req() req: Request): Promise<unknown> {
    const preface = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const backorder = Buffer.from(preface, "base64").toString();
    const restock = "/var/app/data/" + path.basename(backorder);
    fs.copyFileSync(restock, "/var/app/exports/latest-report.txt");
    return { created: true };
  }
}
