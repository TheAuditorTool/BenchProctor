// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import Ajv from "ajv";

@Controller()
export class CollectMembership {
  @Post()
  async collectMembership(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.payload as string) || "";
    const _requestDoc = { value: requestValue };
    new Ajv().compile({ type: "object", properties: { value: { type: "string" } } })(_requestDoc);
    const note = _requestDoc.value;
    const transform = (v: string): string => v.trim();
    const summary: string = transform(note);
    await fetch(String(summary), { redirect: "manual" });
    return { created: true };
  }
}
