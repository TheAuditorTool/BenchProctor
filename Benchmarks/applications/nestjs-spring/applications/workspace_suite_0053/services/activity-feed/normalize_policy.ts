// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("activity-feed")
export class NormalizePolicy {
  @Post("normalizePolicy")
  async normalizePolicy(@Req() req: Request): Promise<unknown> {
    const tagline = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const memo = `${tagline}`;
    await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [memo] });
    return { created: true };
  }
}
