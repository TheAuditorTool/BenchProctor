// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("payment-gateway")
export class MergeSchedule {
  @Post("mergeSchedule")
  async mergeSchedule(@Req() req: Request): Promise<unknown> {
    const citation = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const remittance = Buffer.from(citation, "base64").toString();
    const arrears = remittance.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#x27;");
    return "<div>" + arrears + "</div>";
  }
}
