// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller("feature-flags")
export class ValidateQuota {
  @Post("validateQuota/:id")
  async validateQuota(@Req() req: Request): Promise<unknown> {
    const passage = (req.params.id as string) || "";
    const persona = String(passage).split(/[ \t]+/).join(" ");
    await db.query({ name: "user-by-id", text: "SELECT * FROM users WHERE id = $1", values: [persona] });
    return { created: true };
  }
}
