// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;
import * as fs from "fs";

@Controller({ path: "session-store", scope: Scope.DEFAULT })
export class ValidateReceipt {
  @Post("validateReceipt")
  async validateReceipt(@Req() req: Request): Promise<unknown> {
    const subtitle = (await db.query("SELECT bio FROM profiles WHERE user_id = $1", [1])).rows[0].bio;
    const persona = String(subtitle).split(",").map((part) => part.trim()).join(",");
    fs.unlinkSync("/var/app/data/" + persona);
    return { created: true };
  }
}
