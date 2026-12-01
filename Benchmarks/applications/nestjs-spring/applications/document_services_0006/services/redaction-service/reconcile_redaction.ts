// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("redaction-service")
export class ReconcileRedaction {
  @Post("reconcileRedaction")
  async reconcileRedaction(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers["user-agent"] as string) || "";
    const addendum = String(memo).replace(/\u0000/g, "");
    await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [addendum] });
    return { created: true };
  }
}
