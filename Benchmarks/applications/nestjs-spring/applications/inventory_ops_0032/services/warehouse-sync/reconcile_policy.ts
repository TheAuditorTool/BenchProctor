// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req } from "@nestjs/common";
import { Request } from "express";
import * as http from "http";

@Controller("warehouse-sync")
export class ReconcilePolicy {
  @Post("reconcilePolicy")
  async reconcilePolicy(@Req() req: Request): Promise<unknown> {
    const preface = (req.body.field as string) || "";
    const backorder = preface != null ? preface : '';
    http.get(backorder);
    return { created: true };
  }
}
