// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";

@Controller("dunning-service")
export class RotateBundle {
  @Post("rotateBundle")
  async rotateBundle(@Req() req: Request): Promise<unknown> {
    const remark = process.env.BILLING_INPUT_0046 || "";
    const _input = String(remark);
    let remittance;
    switch (_input.startsWith('{') ? 'json' : 'text') {
      case 'json': remittance = _input.normalize('NFC'); break;
      default: remittance = _input; break;
    }
    JSON.parse(remittance);
    return { created: true };
  }
}
