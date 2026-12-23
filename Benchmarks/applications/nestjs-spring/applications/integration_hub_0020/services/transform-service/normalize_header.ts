// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as zod from "zod";
import axios from "axios";

@Controller()
export class NormalizeHeader {
  @Post()
  async normalizeHeader(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const note = _boundInput.success ? _boundInput.data : requestValue;
    const _obj: Record<string, string> = { payload: note };
    const _field: string = ['content', 'payload'].find((name) => name in _obj) ?? 'payload';
    const handshake: string = _obj[_field];
    await axios.head(String(handshake), { timeout: 5000, maxRedirects: 0 });
    return { created: true };
  }
}
