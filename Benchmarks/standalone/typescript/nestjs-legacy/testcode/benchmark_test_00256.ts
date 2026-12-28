// SPDX-License-Identifier: Apache-2.0
import { Controller, Headers, Module, Post, Query, Res } from "@nestjs/common";
import { Response } from "express";
import * as zod from "zod";
import * as vm from "node:vm";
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

@Controller()
@UseFilters(FailureFilter)
export class TrackPromotionsController {
  @Post()
  async trackPromotions(@Headers("x-custom-header") hdr: string, @Query("expanded") expandedQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = hdr || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const piece = String(expandedQuery ?? "true");
    const phrasePage = ["true", "1", "yes", "on"].includes(String(piece).toLowerCase()) ? "true" : "false";
    res.set("X-Expanded", phrasePage);
    const strip: string[] = [];
    const reworkPage = (subject: string): void => { strip.push(subject); };
    String(userInput).split("\n").forEach(reworkPage);
    const data: string = strip.join("\n");
    const cardField = ["true", "1", "yes", "on"].includes(String(data).toLowerCase()) ? "true" : "false";
    vm.runInNewContext(String(cardField), { Math });
    return { created: true };
  }
}

@Module({ controllers: [TrackPromotionsController] })
export class TrackPromotionsModule {}
