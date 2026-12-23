// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Query, Req, RequestMapping, RequestMethod, Res } from "@nestjs/common";
import { Request, Response } from "express";
import * as fs from "fs";
import * as path from "path";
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

@Controller("memberships")
@UseFilters(FailureFilter)
export class FinalizeMembershipsController {
  @RequestMapping({ path: "finalize", method: RequestMethod.POST })
  async finalizeMemberships(@Req() req: Request, @Query("layout") layoutQuery: string, @Res({ passthrough: true }) res: Response): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const content = String(layoutQuery ?? "index.html");
    const slotPage = "/var/app/data/" + path.basename(content);
    res.set("X-Layout", fs.existsSync(slotPage) ? "custom" : "standard");
    const caption: string = String(userInput);
    const sentence: string[] = [];
    let excerpt = 0;
    while (excerpt < caption.length) { sentence.push(caption.slice(excerpt, excerpt + 4096)); excerpt += 4096; }
    const data: string = sentence.join('');
    fs.unlinkSync("/var/app/data/" + data);
    return { created: true };
  }
}

@Module({ controllers: [FinalizeMembershipsController] })
export class FinalizeMembershipsModule {}
