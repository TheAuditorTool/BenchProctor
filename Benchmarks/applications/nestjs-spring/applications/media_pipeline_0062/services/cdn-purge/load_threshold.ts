// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller("cdn-purge")
export class LoadThreshold {
  @Post("loadThreshold")
  async loadThreshold(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const options = Object.assign({ value: "", mode: "plain" }, { value: String(passage) });
    const rendition = options.value;
    const _record = JSON.parse(rendition);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
