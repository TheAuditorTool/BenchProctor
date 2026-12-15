// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
const { db } = shared;

@Controller({ path: "support-api", scope: Scope.DEFAULT })
export class ExportMacro {
  @Post("exportMacro")
  async exportMacro(@Req() req: Request): Promise<unknown> {
    const tagline = (await db.query("SELECT name FROM users WHERE id = $1", [1])).rows[0].name;
    const transform = (v: string): string => v.trim();
    const inquiry: string = transform(tagline);
    return "<div>" + inquiry + "</div>";
  }
}
