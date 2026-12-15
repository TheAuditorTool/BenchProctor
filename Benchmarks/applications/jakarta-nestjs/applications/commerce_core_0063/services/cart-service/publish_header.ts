// SPDX-License-Identifier: Apache-2.0
import { Controller, Req, RequestMapping, RequestMethod } from "@nestjs/common";
import { Request } from "express";
import * as nodeSerialize from "node-serialize";
import * as zod from "zod";

@Controller()
export class PublishHeader {
  @RequestMapping({ path: "cart-service/publishHeader", method: RequestMethod.POST })
  async publishHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers["user-agent"] as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const snippet = _boundInput.success ? _boundInput.data : requestValue;
    const _input = String(snippet);
    let voucher;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': voucher = _input.normalize('NFC'); break;
      default: voucher = _input; break;
    }
    nodeSerialize.unserialize(voucher);
    return { created: true };
  }
}
