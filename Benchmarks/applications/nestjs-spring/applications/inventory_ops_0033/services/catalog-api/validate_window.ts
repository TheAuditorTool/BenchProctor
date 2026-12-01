// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import isoDompurify from "isomorphic-dompurify";
import * as marked from "marked";

@Controller("catalog-api")
export class ValidateWindow {
  @Post("validateWindow")
  async validateWindow(@Req() req: Request): Promise<unknown> {
    const citation = (req.headers["user-agent"] as string) || "";
    const restock = isoDompurify.sanitize(marked.parse(citation) as string);
    return "<div>" + restock + "</div>";
  }
}
