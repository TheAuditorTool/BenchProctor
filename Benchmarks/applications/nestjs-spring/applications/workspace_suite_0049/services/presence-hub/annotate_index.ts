// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("presence-hub")
export class AnnotateIndex {
  @Post("annotateIndex")
  async annotateIndex(@Req() req: Request): Promise<unknown> {
    const synopsis = ((await (await fetch("https://api.partner.example/v1/records")).json()) as { data?: string }).data || "";
    const transcript = `${synopsis}`;
    JSON.parse(transcript);
    return { created: true };
  }
}
