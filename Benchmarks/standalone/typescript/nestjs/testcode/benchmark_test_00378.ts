// SPDX-License-Identifier: Apache-2.0
import { Controller, Post, Req, Res, Scope, ForbiddenException } from "@nestjs/common";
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

@Controller({ path: "tickets", scope: Scope.DEFAULT })
@UseFilters(FailureFilter)
export class ArchiveTicketsController {
  @Post("archive")
  async archiveTickets(@Req() req: Request, @Res() res: Response): Promise<unknown> {
    const userInput = (req.body as string) || "";
    const data = String(userInput).replace(/\u0000/g, "");
    let _origin = "";
    try { const _target = new URL(String(data)); _origin = _target.protocol + "//" + _target.hostname + ":" + (_target.port || (_target.protocol === "https:" ? "443" : "80")); } catch (e) { throw new ForbiddenException({error:"host not allowed"}); }
    if (!/^(https:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):443|http:\/\/(api\.trustmesh\.internal|assets\.trustcdn\.io):80)$/.test(_origin)) { throw new ForbiddenException({error:"host not allowed"}); }
    res.set("Refresh", "0; url=" + String(data)).end(); return;
  }
}
