// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller("webhook-receiver")
export class NormalizeWebhook {
  @Post("normalizeWebhook")
  async normalizeWebhook(@Req() req: Request): Promise<unknown> {
    const passage = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const handshake = Buffer.from(passage, "base64").toString();
    fs.unlinkSync("/var/app/data/" + handshake);
    return { created: true };
  }
}
