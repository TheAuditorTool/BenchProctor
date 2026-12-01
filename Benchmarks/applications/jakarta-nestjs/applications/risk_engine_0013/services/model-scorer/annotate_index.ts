// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("model-scorer")
export class AnnotateIndex {
  @Post("annotateIndex")
  async annotateIndex(@Req() req: Request): Promise<unknown> {
    const headline = (req.body as string) || "";
    const verdict = Buffer.from(headline, "utf-8").toString();
    JSON.parse(verdict);
    return { created: true };
  }
}
