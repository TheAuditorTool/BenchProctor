// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";
import * as zod from "zod";

@Controller()
export class CollectWindow {
  @RequestMapping({ path: "partner-registry/collectWindow", method: RequestMethod.POST })
  async collectWindow(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const heading = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = heading;
    const handshake = (_raw && _raw.length > 0) ? _raw : 'default';
    http.get(handshake);
    return { created: true };
  }
}
