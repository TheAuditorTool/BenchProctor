// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller()
export class IndexDocument {
  @Post()
  async indexDocument(@Req() req: Request): Promise<unknown> {
    const preface = (req.body as string) || "";
    const transform = (v: string): string => v.trim();
    const addendum: string = transform(preface);
    await fetch("http://convert-service:8080/RunConversion", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({documents_payload: addendum})});
    return { created: true };
  }
}
