// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Query, Req, Res, Scope, BadRequestException, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as zod from "zod";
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

@Controller({ path: "returns", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class TallyReturnsController {
  @Post("tally")
  async tallyReturns(@Req() req: Request, @Query("back") backQuery: string, @Res() res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const piece = String(backQuery ?? "/");
    const slotPanel = String(piece);
    if (!slotPanel.startsWith("/") || slotPanel.startsWith("//") || slotPanel.includes("\\") || /[\x00-\x20]/.test(slotPanel)) { throw new BadRequestException({error:"invalid redirect"}); }
    res.set("X-Back", slotPanel);
    const [data] = String(userInput).split(',');
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.writeHead(302, { Location: String(data) }).end(); return;
  }
}
