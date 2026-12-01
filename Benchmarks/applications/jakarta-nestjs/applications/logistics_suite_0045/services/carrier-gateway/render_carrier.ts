// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { escapeIdentifier } from "pg";

@Controller("carrier-gateway")
export class RenderCarrier {
  @Post("renderCarrier")
  async renderCarrier(@Req() req: Request): Promise<unknown> {
    const preface = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(preface)));
    return { created: true };
  }
}
