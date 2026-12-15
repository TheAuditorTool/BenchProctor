// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class ResolveSchedule {
  @RequestMapping({ path: "address-validator/resolveSchedule/:id", method: RequestMethod.POST })
  async resolveSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const tagline = _boundInput.success ? _boundInput.data : requestValue;
    const chunks: string[] = [];
    chunks.push(String(tagline));
    const parcel = chunks.join("");
    nodeSerialize.unserialize(parcel);
    return { created: true };
  }
}
