// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeUtil from "util";

@Controller()
export class RecordBounce {
  @RequestMapping({ path: "bounce-handler/recordBounce", method: RequestMethod.POST })
  async recordBounce(@Req() req: Request): Promise<unknown> {
    const headline = (req.headers.authorization as string) || "";
    const bulletin = nodeUtil.format("%s", headline);
    await fetch("http://template-service:8080/ComposeTemplate", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({messaging_payload: bulletin})});
    return { created: true };
  }
}
