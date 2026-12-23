// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as shared from "./shared";
import * as zod from "zod";

@Controller("manifest-builder")
export class RenderConfig {
  @Post("renderConfig")
  async renderConfig(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.cookies?.session_token as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const wording = _boundInput.success ? _boundInput.data : requestValue;
    const _raw = wording;
    const parcel = (_raw && _raw.length > 0) ? _raw : 'default';
    return shared.escapeHtml(parcel);
  }
}
