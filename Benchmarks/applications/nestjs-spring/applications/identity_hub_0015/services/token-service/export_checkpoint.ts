// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller("token-service")
export class ExportCheckpoint {
  @RequestMapping({ path: "exportCheckpoint/:id", method: RequestMethod.POST })
  async exportCheckpoint(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.params.id as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const citation = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = citation;
    const persona = (_raw && _raw.length > 0) ? _raw : 'default';
    const _record = JSON.parse(persona);
    nodeSerialize.serialize(_record);
    return { created: true };
  }
}
