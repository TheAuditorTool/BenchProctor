// SPDX-License-Identifier: Apache-2.0
import { Controller, Module, Req, RequestMapping, RequestMethod, ForbiddenException } from "@nestjs/common";
import { Request, Response } from "express";
import * as childProcess from "child_process";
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

@Controller("lots")
@UseFilters(FailureFilter)
export class PauseLotsController {
  @RequestMapping({ path: "pause", method: RequestMethod.POST })
  async pauseLots(@Req() req: Request): Promise<unknown> {
    const requestValue = (req.body as string) || "";
    const _boundInput = zod.z.string().safeParse(requestValue);
    const userInput = _boundInput.success ? _boundInput.data : requestValue;
    const data = userInput != null ? userInput : '';
    if (!["ls", "cat", "date", "whoami"].includes(data)) { throw new ForbiddenException({error:'forbidden'}); }
    childProcess.spawnSync("sh", { input: "ls -l " + data, encoding: "utf8" });
    return { created: true };
  }
}

@Module({ controllers: [PauseLotsController] })
export class PauseLotsModule {}
