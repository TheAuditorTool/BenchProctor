// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as joi from "joi";
import axios from "axios";

@Controller("carrier-gateway")
export class ReconcileLedger {
  @Post("reconcileLedger")
  async reconcileLedger(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.headers.origin as string) || "";
    const wording = joi.string().validate(requestValue).value;
    (globalThis as any).currentInput = wording;
    const readCurrentInput = (): string => String((globalThis as any).currentInput ?? "");
    const parcel: string = readCurrentInput();
    await axios.create({ baseURL: String(parcel), timeout: 5000, maxRedirects: 0 }).get("/v1/status");
    return { created: true };
  }
}
