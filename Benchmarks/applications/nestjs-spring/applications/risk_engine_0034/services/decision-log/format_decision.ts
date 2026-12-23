// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller("decision-log")
export class FormatDecision {
  @RequestMapping({ path: "formatDecision", method: RequestMethod.POST })
  async formatDecision(@Req() req: Request): Promise<unknown> {
    const requestValue = ((req as any).files?.[0]?.buffer?.toString("utf8") as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const paragraph = _boundInput.success ? _boundInput.data : requestValue;
    const verdict = [String(paragraph), ""].filter((item) => item.length > 0)[0] ?? "";
    nodeSerialize.unserialize(verdict);
    return { created: true };
  }
}
