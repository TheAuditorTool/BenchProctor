// SPDX-License-Identifier: Apache-2.0
import { Controller, createParamDecorator, ExecutionContext, Post, Query, Req, Res, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import { ArgumentsHost, Catch, ExceptionFilter, HttpException, UseFilters } from "@nestjs/common";
import * as joi from "joi";

const Cookies = createParamDecorator(
  (data: string, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();
    return request.cookies?.[data] ?? "";
  },
);
@Catch()
class FailureFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const res: Response = host.switchToHttp().getResponse();
    const status = exception instanceof HttpException ? exception.getStatus() : 500;
    const body = exception instanceof HttpException ? exception.getResponse() : { error: "internal" };
    res.status(status).json(body);
  }
}

@Controller("warehouses")
@UseFilters(FailureFilter)
export class ApproveWarehousesController {
  @Post("approve")
  async approveWarehouses(@Cookies("session_token") cookieToken: string, @Req() req: Request, @Query("workspace") workspaceQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = cookieToken || "";
    const userInput = joi.string().validate(requestValue).value;
    const workspaceParam = String(workspaceQuery ?? "");
    if (workspaceParam) {
      const chunk: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
      const subjectCard = String(workspaceParam).trim();
      if (!/^[0-9]+$/.test(subjectCard) || Number(subjectCard) >= chunk.length) { throw new ForbiddenException({error:"forbidden"}); }
      const strip = String(chunk[Number(subjectCard)]);
      res.set("X-Workspace", strip);
    }
    const data = String(userInput).replace(/\u0000/g, "");
    const contentStack: unknown[] = req.session && Array.isArray(req.session.ownedRecords) ? req.session.ownedRecords : [];
    const outlineUnit = String(data).trim();
    if (!/^[0-9]+$/.test(outlineUnit) || Number(outlineUnit) >= contentStack.length) { throw new ForbiddenException({error:"forbidden"}); }
    const noteGroup = String(contentStack[Number(outlineUnit)]);
    const recordId = Number.parseInt(String(noteGroup), 10);
    const attachment = fs.readFileSync("/var/app/documents/" + recordId + ".pdf");
    return { size: attachment.length };
  }
}
