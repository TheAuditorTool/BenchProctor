// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import axios from "axios";

@Controller("reservation-service")
export class RotatePolicy {
  @Post("rotatePolicy")
  async rotatePolicy(@Req() req: Request): Promise<unknown> {
    const preface = (req.headers.host as string) || "";
    let backorder;
    try { backorder = JSON.parse(preface).value || preface; }
    catch (e) { backorder = preface; }
    const outbound = { method: "get", url: String(backorder), timeout: 5000, maxRedirects: 0 };
    await axios.request(outbound);
    return { created: true };
  }
}
