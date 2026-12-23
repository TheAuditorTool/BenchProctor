// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as childProcess from "child_process";
import * as zod from "zod";

@Controller()
export class DispatchDelivery {
  @RequestMapping({ path: "delivery-service/dispatchDelivery", method: RequestMethod.POST })
  async dispatchDelivery(@Req() req: Request): Promise<unknown> {
    const requestValue = req.body.messaging_payload || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const phrase = _boundInput.success ? _boundInput.data : requestValue;
    childProcess.spawnSync("sh", { input: "ls -l " + phrase, encoding: "utf8" });
    return { created: true };
  }
}
