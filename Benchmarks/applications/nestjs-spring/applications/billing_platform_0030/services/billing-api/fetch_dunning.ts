// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("billing-api")
export class FetchDunning {
  @Post("fetchDunning")
  async fetchDunning(@Req() req: Request): Promise<unknown> {
    const snippet = process.env.BILLING_INPUT_0030 || "";
    const arrears = String(snippet).split(/[ \t]+/).join(" ");
    await db.query("SELECT * FROM users WHERE id = $1", [arrears]);
    return { created: true };
  }
}
