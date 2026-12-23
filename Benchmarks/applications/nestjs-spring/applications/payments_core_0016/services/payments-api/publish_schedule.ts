// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Scope } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller({ path: "payments-api", scope: Scope.DEFAULT })
export class PublishSchedule {
  @Post("publishSchedule")
  async publishSchedule(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body?.variables?.input as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const passage = _boundInput.success ? _boundInput.data : requestValue;
    const payload = { raw: passage, get value() { return String(this.raw).normalize("NFC"); } };
    const remittance = payload.value;
    await axios.head(String(remittance), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
