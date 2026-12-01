// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("sampling-config")
export class AnnotateTrace {
  @Post("annotateTrace")
  async annotateTrace(@Req() req: Request): Promise<unknown> {
    const memo = (req.headers.authorization as string) || "";
    return "<div>" + memo + "</div>";
  }
}
