// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, BadRequestException } from "@nestjs/common";
import { Request, Response } from "express";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";

@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("leads")
@UseFilters(FailureFilter)
export class UpdateLeadsController {
  @Post("update")
  async updateLeads(@Req() req: Request): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const portion = { value: String(userInput), receivedAt: Date.now() };
    const { value: data } = portion;
    const recordCount = parseInt(String(data), 10);
    const contentTile = Math.imul(recordCount, 16) >>> 0;
    if (contentTile !== recordCount * 16) { throw new BadRequestException({ error: "result out of range" }); }
    const offsets = new Uint32Array(contentTile);
    return { slots: offsets.length };
  }
}
