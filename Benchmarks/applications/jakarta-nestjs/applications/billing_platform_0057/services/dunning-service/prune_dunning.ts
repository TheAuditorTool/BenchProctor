// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import { escapeIdentifier } from "pg";

@Controller("dunning-service")
export class PruneDunning {
  @Post("pruneDunning")
  async pruneDunning(@Req() req: Request): Promise<unknown> {
    const caption = (req.headers["user-agent"] as string) || "";
    const remittance = caption != null ? caption : '';
    await db.query("SELECT * FROM users ORDER BY " + escapeIdentifier(String(remittance)));
    return { created: true };
  }
}
