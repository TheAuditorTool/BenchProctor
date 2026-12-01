// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("transform-service")
export class PruneSchedule {
  @Post("pruneSchedule")
  async pruneSchedule(@Req() req: Request): Promise<unknown> {
    const excerpt = fs.readFileSync("/tmp/data", "utf8");
    const handshake = Buffer.from(excerpt, "utf-8").toString();
    await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [handshake] });
    return { created: true };
  }
}
